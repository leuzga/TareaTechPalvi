import { match } from 'ts-pattern';
import type { Alert, Severity } from './types';

const severityWeight = (s: Severity): number =>
  match(s)
    .with('critical', () => 2)
    .with('warning',  () => 1)
    .with('info',     () => 0)
    .exhaustive();

/** Sorts alerts from most to least severe. */
export const sortBySeverity = (alerts: ReadonlyArray<Alert>): ReadonlyArray<Alert> =>
  [...alerts].sort((a, b) => severityWeight(b.severity) - severityWeight(a.severity));

/** Returns at most the top 3 alerts after sorting. */
export const takeTop3 = (alerts: ReadonlyArray<Alert>): ReadonlyArray<Alert> =>
  sortBySeverity(alerts).slice(0, 3);
