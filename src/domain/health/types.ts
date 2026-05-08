/** Tri-state health classification for a KPI. */
export type HealthStatus = 'critical' | 'warning' | 'healthy';

/** Fully scored KPI ready for display. */
export interface HealthScore {
  readonly key: string;
  readonly label: string;
  readonly value: number;
  readonly baseline: number;
  readonly trend: 'up' | 'down' | 'stable';
  readonly status: HealthStatus;
  readonly unit: 'percentage' | 'minutes' | 'count' | 'days';
}
