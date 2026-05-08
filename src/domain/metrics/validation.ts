import { z } from 'zod';

const metricValue = z.union([z.number(), z.null()]);

const rawMetricsPayloadSchema = z.object({
  traffic: metricValue,
  leads_created: metricValue,
  leads_qualified: metricValue,
  deals_created: metricValue,
  deals_won: metricValue,
  deals_lost: metricValue,
  avg_response_time_min: metricValue,
  avg_deal_cycle_days: metricValue,
  stale_deals: metricValue,
  support_tickets_opened: metricValue,
  support_avg_resolution_hours: metricValue,
});

const rawDayMetricsSchema = z.object({
  date: z.string(),
  metrics: rawMetricsPayloadSchema,
});

const datasetMetadataSchema = z.object({
  start_date: z.string(),
  end_date: z.string(),
  days: z.number(),
});

const rawDatasetSchema = z.object({
  metadata: datasetMetadataSchema,
  days: z.array(rawDayMetricsSchema),
});

/** Full metrics.json schema. */
export const metricsJSONSchema = z.object({
  A: rawDatasetSchema,
  B: rawDatasetSchema,
  C: rawDatasetSchema,
  D: rawDatasetSchema,
});

export type MetricsJSONInput = z.input<typeof metricsJSONSchema>;
