import * as O from 'fp-ts/Option';
import { pipe } from 'fp-ts/function';
import { match } from 'ts-pattern';
import type { DayMetrics } from '../metrics/types';
import { getLatestDate, filterLast30Days, filterLast7Days } from '../trends/windows';
import { calculateBaseline, compareToBaseline } from '../trends/comparison';
import type { Alert, Severity } from './types';

interface MetricSnapshot {
  readonly key: string;
  readonly current: number;
  readonly baseline: number;
  readonly direction: 'higher_is_better' | 'lower_is_better';
}

/**
 * Maps a percent-change value to a Severity using direction-aware thresholds.
 * Critical: >20% worse than baseline. Warning: 10–20% worse.
 */
const severityFromPctChange = (
  pctChange: number,
  direction: 'higher_is_better' | 'lower_is_better'
): Severity =>
  match({ direction, pctChange })
    .with({ direction: 'higher_is_better' }, ({ pctChange: p }) =>
      p <= -0.2 ? 'critical' : p <= -0.1 ? 'warning' : 'info'
    )
    .with({ direction: 'lower_is_better' }, ({ pctChange: p }) =>
      p >= 0.2 ? 'critical' : p >= 0.1 ? 'warning' : 'info'
    )
    .exhaustive();

/** Produces a human-readable, actionable alert message for a given metric and severity. */
const buildMessage = (key: string, value: number, severity: Severity): string =>
  match({ key, severity })
    .with({ key: 'avg_response_time_min', severity: 'critical' }, () =>
      `Response time ${Math.round(value)}min is killing conversion`
    )
    .with({ key: 'avg_response_time_min', severity: 'warning' }, () =>
      `Response time ${Math.round(value)}min is above optimal`
    )
    .with({ key: 'win_rate', severity: 'critical' }, () =>
      `Win rate ${(value * 100).toFixed(1)}% — review your closing process`
    )
    .with({ key: 'win_rate', severity: 'warning' }, () =>
      `Win rate ${(value * 100).toFixed(1)}% falling vs baseline`
    )
    .with({ key: 'stale_deals', severity: 'critical' }, () =>
      `${Math.round(value)} deals with no activity >60 days`
    )
    .with({ key: 'stale_deals', severity: 'warning' }, () =>
      `${Math.round(value)} stalled deals — require follow-up`
    )
    .with({ key: 'support_avg_resolution_hours', severity: 'critical' }, () =>
      `Support friction is impacting sales`
    )
    .with({ key: 'support_avg_resolution_hours', severity: 'warning' }, () =>
      `Support resolution time is elevated`
    )
    .otherwise(() => `${key}: ${value.toFixed(1)} out of baseline`)

/** Detects alerts from the dataset using last-7d current vs last-30d baseline. */
export const detectAlerts = (days: ReadonlyArray<DayMetrics>): ReadonlyArray<Alert> => {
  const latest = getLatestDate(days);
  if (!latest) return [];

  const last7 = filterLast7Days(latest)(days);
  const last30 = filterLast30Days(latest)(days);

  const wonTotal = last30.reduce<number>((s, d) => s + (d.deals_won ?? 0), 0);
  const lostTotal = last30.reduce<number>((s, d) => s + (d.deals_lost ?? 0), 0);
  const winRate = wonTotal + lostTotal === 0 ? 0 : wonTotal / (wonTotal + lostTotal);

  const snapshots: ReadonlyArray<MetricSnapshot> = [
    pipe(
      O.Do,
      O.bind('current', () => calculateBaseline(last7, 'avg_response_time_min')),
      O.bind('baseline', () => calculateBaseline(last30, 'avg_response_time_min')),
      O.map(({ current, baseline }): MetricSnapshot => ({
        key: 'avg_response_time_min',
        current,
        baseline,
        direction: 'lower_is_better',
      })),
      O.toNullable
    ),
    pipe(
      O.Do,
      O.bind('baseline', () => calculateBaseline(last30, 'stale_deals')),
      O.bind('current', () => {
        const latest7 = last7[last7.length - 1];
        return latest7?.stale_deals != null ? O.some(latest7.stale_deals) : O.none;
      }),
      O.map(({ current, baseline }): MetricSnapshot => ({
        key: 'stale_deals',
        current,
        baseline,
        direction: 'lower_is_better',
      })),
      O.toNullable
    ),
    pipe(
      O.Do,
      O.bind('current', () => calculateBaseline(last7, 'support_avg_resolution_hours')),
      O.bind('baseline', () => calculateBaseline(last30, 'support_avg_resolution_hours')),
      O.map(({ current, baseline }): MetricSnapshot => ({
        key: 'support_avg_resolution_hours',
        current,
        baseline,
        direction: 'lower_is_better',
      })),
      O.toNullable
    ),
    {
      key: 'win_rate',
      current: winRate,
      baseline: 0.25,
      direction: 'higher_is_better',
    },
  ].filter((s): s is MetricSnapshot => s !== null);

  return snapshots.flatMap((s): Alert[] => {
    const pct = compareToBaseline(s.current, s.baseline);
    const severity = severityFromPctChange(pct, s.direction);
    if (severity === 'info') return [];
    return [{ severity, metric: s.key, value: s.current, message: buildMessage(s.key, s.current, severity) }];
  });
};
