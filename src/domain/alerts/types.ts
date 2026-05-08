export type Severity = 'critical' | 'warning' | 'info';

export interface Alert {
  readonly severity: Severity;
  readonly message: string;
  readonly metric: string;
  readonly value: number;
}
