export type FunnelStage =
  | 'traffic_to_leads'
  | 'leads_to_qualified'
  | 'qualified_to_deals'
  | 'deals_to_won';

export interface ConversionRate {
  readonly stage: FunnelStage;
  readonly rate: number;
  readonly benchmark: { readonly min: number; readonly max: number };
  readonly isBottleneck: boolean;
}

export interface FunnelAbsoluteValues {
  readonly traffic: number;
  readonly leads: number;
  readonly qualified: number;
  readonly deals: number;
  readonly won: number;
}

export interface FunnelData {
  readonly absolutes: FunnelAbsoluteValues;
  readonly conversions: ReadonlyArray<ConversionRate>;
  readonly bottleneck: FunnelStage | null;
}
