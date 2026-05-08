/** Formats a decimal ratio as a percentage string, e.g. 0.25 → "25.0%" */
export const formatPercentage = (value: number, decimals = 1): string =>
  `${(value * 100).toFixed(decimals)}%`;

/** Formats minutes into "Xh Ym" if ≥60, otherwise "Xm". */
export const formatMinutes = (value: number): string => {
  const mins = Math.round(value);
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
};

/** Formats an integer count, e.g. 1234 → "1,234". */
export const formatCount = (value: number): string =>
  Math.round(value).toLocaleString('en-US');

/** Formats a number with fixed decimals. */
export const formatNumber = (value: number, decimals = 2): string =>
  value.toFixed(decimals);

/** Formats a day count, e.g. 24.3 → "24d". */
export const formatDays = (value: number): string =>
  `${Math.round(value)}d`;
