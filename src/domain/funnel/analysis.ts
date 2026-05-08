import * as O from 'fp-ts/Option';
import { pipe } from 'fp-ts/function';
import type { DayMetrics } from '../metrics/types';
import type { ConversionRate, FunnelAbsoluteValues, FunnelStage } from './types';
import { BENCHMARKS } from './benchmarks';

/**
 * Safe division returning None when divisor is zero.
 * Avoids NaN/Infinity in conversion rate calculations.
 */
const safeDivide = (numerator: number, denominator: number): O.Option<number> =>
  denominator === 0 ? O.none : O.some(numerator / denominator);

/** Sums non-null values of a metric key across a day slice. */
const sumMetric = (
  days: ReadonlyArray<DayMetrics>,
  key: keyof Omit<DayMetrics, 'date'>
): number =>
  days.reduce<number>((acc, d) => {
    const v = d[key];
    return typeof v === 'number' ? acc + v : acc;
  }, 0);

/** Builds absolute funnel totals over the given day slice. */
export const calculateAbsolutes = (
  days: ReadonlyArray<DayMetrics>
): FunnelAbsoluteValues => ({
  traffic:   sumMetric(days, 'traffic'),
  leads:     sumMetric(days, 'leads_created'),
  qualified: sumMetric(days, 'leads_qualified'),
  deals:     sumMetric(days, 'deals_created'),
  won:       sumMetric(days, 'deals_won'),
});

const makeConversion = (
  stage: FunnelStage,
  numerator: number,
  denominator: number,
  gapThreshold = 0.5
): O.Option<ConversionRate> =>
  pipe(
    safeDivide(numerator, denominator),
    O.map((rate) => ({
      stage,
      rate,
      benchmark: BENCHMARKS[stage],
      isBottleneck: rate < BENCHMARKS[stage].min * gapThreshold,
    }))
  );

/** Calculates all funnel conversion rates. Stages with no data are omitted. */
export const calculateAllConversions = (
  days: ReadonlyArray<DayMetrics>
): ReadonlyArray<ConversionRate> => {
  const abs = calculateAbsolutes(days);
  const stages: ReadonlyArray<O.Option<ConversionRate>> = [
    makeConversion('traffic_to_leads',   abs.leads,     abs.traffic),
    makeConversion('leads_to_qualified', abs.qualified, abs.leads),
    makeConversion('qualified_to_deals', abs.deals,     abs.qualified),
    makeConversion('deals_to_won',       abs.won,       abs.deals + sumMetric(days, 'deals_lost')),
  ];
  return stages.flatMap((o) => (O.isSome(o) ? [o.value] : []));
};
