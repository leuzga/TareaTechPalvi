import { describe, it, expect } from 'vitest';
import { calculateAbsolutes, calculateAllConversions } from './analysis';
import type { DayMetrics } from '../metrics/types';

const day: DayMetrics = {
  date: new Date(),
  traffic: 1000,
  leads_created: 40,
  leads_qualified: 10,
  deals_created: 7,
  deals_won: 2,
  deals_lost: 8,
  avg_response_time_min: 30,
  avg_deal_cycle_days: 15,
  stale_deals: 3,
  support_tickets_opened: 2,
  support_avg_resolution_hours: 4,
};

describe('calculateAbsolutes', () => {
  it('sums correctly over multiple days', () => {
    const abs = calculateAbsolutes([day, day]);
    expect(abs.traffic).toBe(2000);
    expect(abs.leads).toBe(80);
    expect(abs.won).toBe(4);
  });

  it('ignores null values', () => {
    const nullDay: DayMetrics = { ...day, traffic: null };
    const abs = calculateAbsolutes([nullDay]);
    expect(abs.traffic).toBe(0);
  });
});

describe('calculateAllConversions', () => {
  it('returns 4 conversion stages for complete data', () => {
    const conversions = calculateAllConversions([day]);
    expect(conversions).toHaveLength(4);
  });

  it('traffic_to_leads rate is leads/traffic', () => {
    const conversions = calculateAllConversions([day]);
    const stage = conversions.find((c) => c.stage === 'traffic_to_leads');
    expect(stage?.rate).toBeCloseTo(40 / 1000);
  });

  it('deals_to_won uses won/(won+lost+deals_created)', () => {
    const conversions = calculateAllConversions([day]);
    const stage = conversions.find((c) => c.stage === 'deals_to_won');
    // denominator = deals_created(7) + deals_lost(8) = 15
    expect(stage?.rate).toBeCloseTo(2 / 15);
  });

  it('omits stage when denominator is zero', () => {
    const zeroDay: DayMetrics = { ...day, traffic: 0 };
    const conversions = calculateAllConversions([zeroDay]);
    expect(conversions.find((c) => c.stage === 'traffic_to_leads')).toBeUndefined();
  });
});
