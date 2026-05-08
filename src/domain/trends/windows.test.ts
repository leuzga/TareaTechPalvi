import { describe, it, expect } from 'vitest';
import { filterLast7Days, filterLast30Days, filterDateRange, getLatestDate } from './windows';
import type { DayMetrics } from '../metrics/types';

const makeDay = (daysAgo: number, ref: Date): DayMetrics => ({
  date: new Date(ref.getTime() - daysAgo * 86_400_000),
  traffic: 100, leads_created: 10, leads_qualified: 5,
  deals_created: 2, deals_won: 1, deals_lost: 1,
  avg_response_time_min: 30, avg_deal_cycle_days: 15,
  stale_deals: 3, support_tickets_opened: 2, support_avg_resolution_hours: 4,
});

describe('filterLast7Days', () => {
  it('keeps only days within last 7 days', () => {
    const ref = new Date('2025-01-10');
    const days = [makeDay(0, ref), makeDay(6, ref), makeDay(7, ref), makeDay(8, ref)];
    const result = filterLast7Days(ref)(days);
    expect(result).toHaveLength(3);
  });
});

describe('filterLast30Days', () => {
  it('keeps only days within last 30 days', () => {
    const ref = new Date('2025-01-31');
    const days = [makeDay(0, ref), makeDay(29, ref), makeDay(30, ref), makeDay(31, ref)];
    const result = filterLast30Days(ref)(days);
    expect(result).toHaveLength(3);
  });
});

describe('filterDateRange', () => {
  it('filters inclusive range', () => {
    const ref = new Date('2025-01-10');
    const days = [makeDay(0, ref), makeDay(3, ref), makeDay(6, ref)];
    const start = new Date(ref.getTime() - 5 * 86_400_000);
    const result = filterDateRange(start, ref)(days);
    expect(result).toHaveLength(2);
  });
});

describe('getLatestDate', () => {
  it('returns null for empty array', () => {
    expect(getLatestDate([])).toBeNull();
  });
  it('returns the most recent date', () => {
    const ref = new Date('2025-01-10');
    const days = [makeDay(5, ref), makeDay(0, ref), makeDay(3, ref)];
    expect(getLatestDate(days)).toEqual(ref);
  });
});
