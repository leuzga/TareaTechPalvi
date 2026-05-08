import * as O from 'fp-ts/Option';
import { pipe } from 'fp-ts/function';
import type { DayMetrics } from '../metrics/types';
import { filterLast7Days, filterDateRange, getLatestDate } from './windows';
import { calculateBaseline } from './comparison';

type MetricKey = keyof Omit<DayMetrics, 'date'>;

const msPerDay = 86_400_000;

/**
 * Compares the metric average for the last 7 days vs the prior 7 days.
 * Returns None if either window has no data.
 */
export const calculateWeekOverWeek = (
  days: ReadonlyArray<DayMetrics>,
  key: MetricKey
): O.Option<number> => {
  const latest = getLatestDate(days);
  if (!latest) return O.none;

  const thisWeek = filterLast7Days(latest)(days);
  const prevStart = new Date(latest.getTime() - 14 * msPerDay);
  const prevEnd = new Date(latest.getTime() - 7 * msPerDay);
  const prevWeek = filterDateRange(prevStart, prevEnd)(days);

  return pipe(
    O.Do,
    O.bind('current', () => calculateBaseline(thisWeek, key)),
    O.bind('prior', () => calculateBaseline(prevWeek, key)),
    O.map(({ current, prior }) =>
      prior === 0 ? 0 : (current - prior) / prior
    )
  );
};

/** Classifies a percent-change value into a trend label. */
export const calculateTrend = (pctChange: number): 'up' | 'down' | 'stable' =>
  pctChange > 0.02 ? 'up' : pctChange < -0.02 ? 'down' : 'stable';
