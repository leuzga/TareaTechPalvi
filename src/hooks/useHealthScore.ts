import { useMemo } from 'react';
import * as O from 'fp-ts/Option';
import { pipe } from 'fp-ts/function';
import type { Dataset } from '../domain/metrics/types';
import type { HealthScore } from '../domain/health/types';
import { thresholds } from '../domain/health/thresholds';
import { scoreMetric, scoreTrend } from '../domain/health/scoring';
import { getLatestDate, filterLast7Days, filterLast30Days } from '../domain/trends/windows';
import { calculateBaseline } from '../domain/trends/comparison';
import type { DateRange } from '../components/Header/DateRangeSelector';

/** Builds the 4 KPI health scores from a dataset using the given analysis window. */
export const useHealthScore = (data: Dataset, range: DateRange = 7): ReadonlyArray<HealthScore> =>
  useMemo(() => {
    const latest = getLatestDate(data);
    if (!latest) return [];

    const filterWindow = range === 7 ? filterLast7Days(latest) : filterLast30Days(latest);
    const current = filterWindow(data);
    const last30 = filterLast30Days(latest)(data);

    const wonTotal = last30.reduce((s, d) => s + (d.deals_won ?? 0), 0);
    const lostTotal = last30.reduce((s, d) => s + (d.deals_lost ?? 0), 0);
    const winRate = wonTotal + lostTotal === 0 ? 0 : wonTotal / (wonTotal + lostTotal);
    const winRateBaseline = 0.25;

    const responseTimeCurrent = pipe(
      calculateBaseline(current, 'avg_response_time_min'),
      O.getOrElse(() => 0)
    );
    const responseTimeBaseline = pipe(
      calculateBaseline(last30, 'avg_response_time_min'),
      O.getOrElse(() => responseTimeCurrent)
    );

    const dealsWeek = current.reduce((s, d) => s + (d.deals_created ?? 0), 0);
    const dealsPriorBaseline = pipe(
      calculateBaseline(last30, 'deals_created'),
      O.map((avg) => avg * range),
      O.getOrElse(() => dealsWeek)
    );

    const lastDay = current[current.length - 1];
    const staleDeals = lastDay?.stale_deals ?? 0;
    const staleBaseline = pipe(
      calculateBaseline(last30, 'stale_deals'),
      O.getOrElse(() => staleDeals)
    );

    const dealCycleCurrent = pipe(
      calculateBaseline(current, 'avg_deal_cycle_days'),
      O.getOrElse(() => 0)
    );
    const dealCycleBaseline = pipe(
      calculateBaseline(last30, 'avg_deal_cycle_days'),
      O.getOrElse(() => dealCycleCurrent)
    );

    const t = thresholds;

    return [
      {
        key: 'win_rate',
        label: 'Win Rate 30d',
        value: winRate,
        baseline: winRateBaseline,
        trend: scoreTrend(winRate, winRateBaseline),
        status: scoreMetric(winRate, winRateBaseline, t.win_rate.direction, t.win_rate.classify),
        unit: 'percentage',
      },
      {
        key: 'avg_response_time_min',
        label: 'Response Time Avg',
        value: responseTimeCurrent,
        baseline: responseTimeBaseline,
        trend: scoreTrend(responseTimeCurrent, responseTimeBaseline),
        status: scoreMetric(responseTimeCurrent, responseTimeBaseline, t.avg_response_time_min.direction, t.avg_response_time_min.classify),
        unit: 'minutes',
      },
      {
        key: 'deals_created_week',
        label: `Deals (${range}d)`,
        value: dealsWeek,
        baseline: dealsPriorBaseline,
        trend: scoreTrend(dealsWeek, dealsPriorBaseline),
        status: scoreMetric(dealsWeek, dealsPriorBaseline, t.deals_created_week.direction, t.deals_created_week.classify),
        unit: 'count',
      },
      {
        key: 'stale_deals',
        label: 'Stale Deals Today',
        value: staleDeals,
        baseline: staleBaseline,
        trend: scoreTrend(staleDeals, staleBaseline),
        status: scoreMetric(staleDeals, staleBaseline, t.stale_deals.direction, t.stale_deals.classify),
        unit: 'count',
      },
      {
        key: 'avg_deal_cycle_days',
        label: 'Deal Cycle Avg',
        value: dealCycleCurrent,
        baseline: dealCycleBaseline,
        trend: scoreTrend(dealCycleCurrent, dealCycleBaseline),
        status: scoreMetric(dealCycleCurrent, dealCycleBaseline, t.avg_deal_cycle_days.direction, t.avg_deal_cycle_days.classify),
        unit: 'days',
      },
    ] satisfies ReadonlyArray<HealthScore>;
  }, [data, range]);
