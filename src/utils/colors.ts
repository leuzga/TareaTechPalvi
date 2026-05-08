import { match } from 'ts-pattern';
import type { HealthStatus } from '../domain/health/types';

export interface StatusColors {
  readonly bg: string;
  readonly text: string;
  readonly border: string;
}

/** Returns Tailwind class sets for a given HealthStatus (light mode only). */
export const getColorByHealth = (status: HealthStatus): StatusColors =>
  match(status)
    .with('critical', () => ({
      bg: 'bg-red-50',
      text: 'text-red-700',
      border: 'border-red-200',
    }))
    .with('warning', () => ({
      bg: 'bg-yellow-50',
      text: 'text-yellow-700',
      border: 'border-yellow-200',
    }))
    .with('healthy', () => ({
      bg: 'bg-green-50',
      text: 'text-green-700',
      border: 'border-green-200',
    }))
    .exhaustive();
