/**
 * Primitive metric value — null when no data was recorded for that day.
 */
export type MetricValue = number | null;

/** Direction indicates whether a higher or lower value is desirable. */
export type Direction = 'higher_is_better' | 'lower_is_better';

/** Dataset key selector. */
export type DatasetKey = 'A' | 'B' | 'C' | 'D';

/** Raw nested metrics object inside each day record. */
export interface RawMetricsPayload {
  readonly traffic: MetricValue;
  readonly leads_created: MetricValue;
  readonly leads_qualified: MetricValue;
  readonly deals_created: MetricValue;
  readonly deals_won: MetricValue;
  readonly deals_lost: MetricValue;
  readonly avg_response_time_min: MetricValue;
  readonly avg_deal_cycle_days: MetricValue;
  readonly stale_deals: MetricValue;
  readonly support_tickets_opened: MetricValue;
  readonly support_avg_resolution_hours: MetricValue;
}

/** Raw daily record as received from the API (nested structure, string date). */
export interface RawDayMetrics {
  readonly date: string;
  readonly metrics: RawMetricsPayload;
}

/** Dataset metadata returned by the API. */
export interface DatasetMetadata {
  readonly start_date: string;
  readonly end_date: string;
  readonly days: number;
}

/** Raw dataset block (one key A/B/C/D). */
export interface RawDataset {
  readonly metadata: DatasetMetadata;
  readonly days: ReadonlyArray<RawDayMetrics>;
}

/** Flat domain daily record with a parsed Date. */
export interface DayMetrics extends RawMetricsPayload {
  readonly date: Date;
}

/** Validated, transformed dataset ready for domain use. */
export type Dataset = ReadonlyArray<DayMetrics>;

/** Top-level structure of the metrics.json API response. */
export interface MetricsJSON {
  readonly A: RawDataset;
  readonly B: RawDataset;
  readonly C: RawDataset;
  readonly D: RawDataset;
}
