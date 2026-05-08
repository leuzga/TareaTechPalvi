import * as O from 'fp-ts/Option';
import { pipe } from 'fp-ts/function';
import { match } from 'ts-pattern';
import type { ConversionRate, FunnelStage } from './types';

/** Gap ratio = (benchmark_min - rate) / benchmark_min. Higher = worse. */
const gapRatio = (cr: ConversionRate): number =>
  cr.benchmark.min === 0 ? 0 : (cr.benchmark.min - cr.rate) / cr.benchmark.min;

/**
 * Returns the funnel stage with the largest relative gap vs benchmark.
 * Returns None when all stages are within benchmark.
 */
export const detectBottleneck = (
  conversions: ReadonlyArray<ConversionRate>
): O.Option<FunnelStage> =>
  pipe(
    conversions,
    (cs) => cs.filter((c) => c.rate < c.benchmark.min),
    (below) =>
      below.length === 0
        ? O.none
        : O.some(
            below.reduce((worst, c) =>
              gapRatio(c) > gapRatio(worst) ? c : worst
            ).stage
          )
  );

/** Human-readable bottleneck severity label. */
export const bottleneckSeverity = (
  rate: number,
  benchmarkMin: number
): 'critical' | 'warning' =>
  match(benchmarkMin === 0 ? 0 : rate / benchmarkMin)
    .when((ratio) => ratio < 0.5, () => 'critical' as const)
    .otherwise(() => 'warning' as const);
