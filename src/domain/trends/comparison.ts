import * as O from 'fp-ts/Option';
import { pipe } from 'fp-ts/function';
import type { DayMetrics, MetricValue } from '../metrics/types';

type MetricKey = keyof Omit<DayMetrics, 'date'>;

/**
 * Extracts non-null numeric values for a metric key from a day slice.
 * Days with null values are excluded — null means no activity that day, not zero.
 */
const extractValues = (
  days: ReadonlyArray<DayMetrics>,
  key: MetricKey
): ReadonlyArray<number> =>
  days.reduce<number[]>((acc, d) => {
    const v: MetricValue = d[key] as MetricValue;
    return v !== null ? [...acc, v] : acc;
  }, []);

/** Returns the arithmetic mean as Option — None when no valid values. */
export const calculateBaseline = (
  days: ReadonlyArray<DayMetrics>,
  key: MetricKey
): O.Option<number> =>
  pipe(
    extractValues(days, key),
    (values) =>
      values.length === 0
        ? O.none
        : O.some(values.reduce((sum, v) => sum + v, 0) / values.length)
  );

/**
 * Returns percent change of current vs baseline.
 * Positive = current is higher than baseline.
 */
export const compareToBaseline = (current: number, baseline: number): number =>
  baseline === 0 ? 0 : (current - baseline) / baseline;
