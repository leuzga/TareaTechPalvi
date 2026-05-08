import { describe, it, expect } from 'vitest';
import * as O from 'fp-ts/Option';
import { calculateBaseline, compareToBaseline } from './comparison';
import type { DayMetrics } from '../metrics/types';

const makeDay = (value: number | null, date = new Date()): DayMetrics => ({
  date,
  traffic: value, leads_created: value, leads_qualified: value,
  deals_created: value, deals_won: value, deals_lost: value,
  avg_response_time_min: value, avg_deal_cycle_days: value,
  stale_deals: value, support_tickets_opened: value, support_avg_resolution_hours: value,
});

describe('calculateBaseline', () => {
  it('returns None for empty array', () => {
    expect(O.isNone(calculateBaseline([], 'traffic'))).toBe(true);
  });
  it('returns None when all values are null', () => {
    expect(O.isNone(calculateBaseline([makeDay(null)], 'traffic'))).toBe(true);
  });
  it('returns average of non-null values', () => {
    const days = [makeDay(10), makeDay(20), makeDay(null), makeDay(30)];
    const result = calculateBaseline(days, 'traffic');
    expect(O.isSome(result) && result.value).toBe(20);
  });
});

describe('compareToBaseline', () => {
  it('returns 0 when baseline is 0', () => {
    expect(compareToBaseline(10, 0)).toBe(0);
  });
  it('returns positive when current > baseline', () => {
    expect(compareToBaseline(120, 100)).toBeCloseTo(0.2);
  });
  it('returns negative when current < baseline', () => {
    expect(compareToBaseline(80, 100)).toBeCloseTo(-0.2);
  });
});
