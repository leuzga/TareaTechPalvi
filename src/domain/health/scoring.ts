import { match } from 'ts-pattern';
import type { HealthStatus } from './types';
import type { Direction } from '../metrics/types';

/**
 * Derives trend direction from percent change relative to baseline.
 * Positive delta means value went up; interpretation depends on direction.
 */
export const scoreTrend = (
  current: number,
  baseline: number
): 'up' | 'down' | 'stable' => {
  const delta = baseline === 0 ? 0 : (current - baseline) / baseline;
  return delta > 0.02 ? 'up' : delta < -0.02 ? 'down' : 'stable';
};

/**
 * Scores a metric against its baseline using direction and percent deviation.
 * Critical: >20% worse than baseline. Warning: 10-20% worse.
 */
export const scoreMetric = (
  current: number,
  baseline: number,
  direction: Direction,
  classifyAbsolute: (v: number) => HealthStatus
): HealthStatus => {
  const absoluteStatus = classifyAbsolute(current);
  if (absoluteStatus === 'critical') return 'critical';

  const pctChange = baseline === 0 ? 0 : (current - baseline) / baseline;

  return match({ direction, pctChange })
    .with(
      { direction: 'higher_is_better' },
      ({ pctChange: p }) =>
        p <= -0.2 ? 'critical' : p <= -0.1 ? 'warning' : 'healthy'
    )
    .with(
      { direction: 'lower_is_better' },
      ({ pctChange: p }) =>
        p >= 0.2 ? 'critical' : p >= 0.1 ? 'warning' : 'healthy'
    )
    .exhaustive();
};
