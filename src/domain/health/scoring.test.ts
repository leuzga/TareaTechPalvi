import { describe, it, expect } from 'vitest';
import { scoreMetric, scoreTrend } from './scoring';

describe('scoreTrend', () => {
  it('returns up when current > baseline by >2%', () => {
    expect(scoreTrend(105, 100)).toBe('up');
  });
  it('returns down when current < baseline by >2%', () => {
    expect(scoreTrend(95, 100)).toBe('down');
  });
  it('returns stable within 2% delta', () => {
    expect(scoreTrend(101, 100)).toBe('stable');
  });
  it('returns stable when baseline is 0', () => {
    expect(scoreTrend(0, 0)).toBe('stable');
  });
});

describe('scoreMetric', () => {
  const alwaysHealthy = () => 'healthy' as const;
  const alwaysCritical = () => 'critical' as const;

  it('returns critical from absolute classify regardless of baseline', () => {
    expect(scoreMetric(5, 5, 'higher_is_better', alwaysCritical)).toBe('critical');
  });

  it('higher_is_better: critical when >20% below baseline', () => {
    expect(scoreMetric(79, 100, 'higher_is_better', alwaysHealthy)).toBe('critical');
  });
  it('higher_is_better: warning when 10-20% below baseline', () => {
    expect(scoreMetric(88, 100, 'higher_is_better', alwaysHealthy)).toBe('warning');
  });
  it('higher_is_better: healthy when within 10% below baseline', () => {
    expect(scoreMetric(95, 100, 'higher_is_better', alwaysHealthy)).toBe('healthy');
  });

  it('lower_is_better: critical when >20% above baseline', () => {
    expect(scoreMetric(121, 100, 'lower_is_better', alwaysHealthy)).toBe('critical');
  });
  it('lower_is_better: warning when 10-20% above baseline', () => {
    expect(scoreMetric(112, 100, 'lower_is_better', alwaysHealthy)).toBe('warning');
  });
  it('lower_is_better: healthy when within 10% above baseline', () => {
    expect(scoreMetric(105, 100, 'lower_is_better', alwaysHealthy)).toBe('healthy');
  });
});
