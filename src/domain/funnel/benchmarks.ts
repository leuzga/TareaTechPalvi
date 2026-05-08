import type { FunnelStage } from './types';

export const BENCHMARKS: Record<FunnelStage, { readonly min: number; readonly max: number }> = {
  traffic_to_leads:    { min: 0.02, max: 0.05 },
  leads_to_qualified:  { min: 0.20, max: 0.25 },
  qualified_to_deals:  { min: 0.60, max: 0.70 },
  deals_to_won:        { min: 0.20, max: 0.30 },
};

export const STAGE_LABELS: Record<FunnelStage, string> = {
  traffic_to_leads:   'Traffic → Leads',
  leads_to_qualified: 'Leads → Qualified',
  qualified_to_deals: 'Qualified → Deals',
  deals_to_won:       'Deals → Won',
};
