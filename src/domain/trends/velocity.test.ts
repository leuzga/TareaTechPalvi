import { describe, it, expect } from 'vitest';
import * as O from 'fp-ts/Option';
import { calculateWeekOverWeek, calculateTrend } from './velocity';
import type { DayMetrics } from '../metrics/types';

const msPerDay = 86_400_000;

const makeDay = (daysAgo: number, ref: Date, traffic: number): DayMetrics => ({
  date: new Date(ref.getTime() - daysAgo * msPerDay),
  traffic,
  leads_created: null, leads_qualified: null, deals_created: null,
  deals_won: null, deals_lost: null, avg_response_time_min: null,
  avg_deal_cycle_days: null, stale_deals: null,
  support_tickets_opened: null, support_avg_resolution_hours: null,
});

describe('calculateWeekOverWeek', () => {
  it('returns None for empty dataset', () => {
    expect(O.isNone(calculateWeekOverWeek([], 'traffic'))).toBe(true);
  });

  it('detects positive WoW growth', () => {
    const ref = new Date('2025-01-14');
    const days = [
      ...Array.from({ length: 7 }, (_, i) => makeDay(i, ref, 200)),
      ...Array.from({ length: 7 }, (_, i) => makeDay(i + 7, ref, 100)),
    ];
    const result = calculateWeekOverWeek(days, 'traffic');
    expect(O.isSome(result) && result.value).toBeGreaterThan(0);
  });
});

describe('calculateTrend', () => {
  it('returns up for pctChange > 0.02', () => expect(calculateTrend(0.05)).toBe('up'));
  it('returns down for pctChange < -0.02', () => expect(calculateTrend(-0.05)).toBe('down'));
  it('returns stable for pctChange within ±0.02', () => expect(calculateTrend(0.01)).toBe('stable'));
});
