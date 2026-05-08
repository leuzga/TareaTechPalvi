import * as E from 'fp-ts/Either';
import { pipe } from 'fp-ts/function';
import type { DatasetKey, Dataset, DayMetrics, MetricsJSON, RawDayMetrics } from './types';
import { metricsJSONSchema } from './validation';

/** Validates raw API response into MetricsJSON. */
export const parseMetricsJSON = (raw: unknown): E.Either<string, MetricsJSON> => {
  const result = metricsJSONSchema.safeParse(raw);
  return result.success
    ? E.right(result.data as MetricsJSON)
    : E.left(result.error.message);
};

/** Flattens nested day record into a flat DayMetrics domain object. */
const toDayMetrics = (raw: RawDayMetrics): DayMetrics => ({
  ...raw.metrics,
  date: new Date(raw.date),
});

/** Extracts and transforms a single dataset by key. */
export const extractDataset = (json: MetricsJSON, key: DatasetKey): Dataset =>
  pipe(json[key].days, (rows) => rows.map(toDayMetrics));
