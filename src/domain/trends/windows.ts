import type { DayMetrics } from '../metrics/types';

const msPerDay = 86_400_000;

/** Returns days within the last N days relative to `refDate`. */
const filterLastNDays =
  (n: number, refDate: Date) =>
  (days: ReadonlyArray<DayMetrics>): ReadonlyArray<DayMetrics> => {
    const cutoff = new Date(refDate.getTime() - n * msPerDay);
    return days.filter((d) => d.date >= cutoff && d.date <= refDate);
  };

export const filterLast7Days =
  (refDate: Date) =>
  (days: ReadonlyArray<DayMetrics>): ReadonlyArray<DayMetrics> =>
    filterLastNDays(7, refDate)(days);

export const filterLast30Days =
  (refDate: Date) =>
  (days: ReadonlyArray<DayMetrics>): ReadonlyArray<DayMetrics> =>
    filterLastNDays(30, refDate)(days);

export const filterDateRange =
  (start: Date, end: Date) =>
  (days: ReadonlyArray<DayMetrics>): ReadonlyArray<DayMetrics> =>
    days.filter((d) => d.date >= start && d.date <= end);

/** Returns the most recent date present in the dataset. */
export const getLatestDate = (days: ReadonlyArray<DayMetrics>): Date | null =>
  days.length === 0
    ? null
    : days.reduce((max, d) => (d.date > max ? d.date : max), days[0].date);
