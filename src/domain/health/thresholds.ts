import type { Direction } from '../metrics/types';
import type { HealthStatus } from './types';

/**
 * Per-metric threshold definition.
 * `classify` maps an absolute value to a HealthStatus independent of baseline comparison.
 * Used as a safety net: absolute classify runs first, baseline comparison second.
 */
export interface Threshold {
  readonly direction: Direction;
  readonly classify: (value: number) => HealthStatus;
}

export const thresholds: Record<string, Threshold> = {
  win_rate: {
    direction: 'higher_is_better',
    classify: (v) => (v >= 0.25 ? 'healthy' : v >= 0.15 ? 'warning' : 'critical'),
  },
  avg_response_time_min: {
    direction: 'lower_is_better',
    classify: (v) => (v < 30 ? 'healthy' : v <= 45 ? 'warning' : 'critical'),
  },
  deals_created_week: {
    direction: 'higher_is_better',
    classify: (v) => (v > 0 ? 'healthy' : 'critical'),
  },
  stale_deals: {
    direction: 'lower_is_better',
    classify: (v) => (v <= 5 ? 'healthy' : v <= 10 ? 'warning' : 'critical'),
  },
  avg_deal_cycle_days: {
    direction: 'lower_is_better',
    classify: (v) => (v < 30 ? 'healthy' : v <= 60 ? 'warning' : 'critical'),
  },
};
