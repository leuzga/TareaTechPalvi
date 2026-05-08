import { describe, it, expect } from 'vitest';
import { sortBySeverity, takeTop3 } from './prioritization';
import type { Alert } from './types';

const makeAlert = (severity: Alert['severity'], metric: string): Alert => ({
  severity,
  metric,
  value: 1,
  message: metric,
});

describe('sortBySeverity', () => {
  it('orders critical > warning > info', () => {
    const alerts = [
      makeAlert('info', 'a'),
      makeAlert('critical', 'b'),
      makeAlert('warning', 'c'),
    ];
    const sorted = sortBySeverity(alerts);
    expect(sorted.map((a) => a.severity)).toEqual(['critical', 'warning', 'info']);
  });

  it('does not mutate the original array', () => {
    const alerts = [makeAlert('warning', 'a'), makeAlert('critical', 'b')];
    const original = [...alerts];
    sortBySeverity(alerts);
    expect(alerts).toEqual(original);
  });
});

describe('takeTop3', () => {
  it('limits result to 3', () => {
    const alerts = Array.from({ length: 5 }, (_, i) => makeAlert('critical', `m${i}`));
    expect(takeTop3(alerts)).toHaveLength(3);
  });

  it('returns all when fewer than 3', () => {
    const alerts = [makeAlert('warning', 'a')];
    expect(takeTop3(alerts)).toHaveLength(1);
  });
});
