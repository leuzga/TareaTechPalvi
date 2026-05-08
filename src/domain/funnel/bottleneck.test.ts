import { describe, it, expect } from 'vitest';
import * as O from 'fp-ts/Option';
import { detectBottleneck, bottleneckSeverity } from './bottleneck';
import type { ConversionRate } from './types';
import { BENCHMARKS } from './benchmarks';

const makeConversion = (stage: ConversionRate['stage'], rate: number): ConversionRate => ({
  stage,
  rate,
  benchmark: BENCHMARKS[stage],
  isBottleneck: rate < BENCHMARKS[stage].min * 0.5,
});

describe('detectBottleneck', () => {
  it('returns None when all stages are within benchmark', () => {
    const conversions: ConversionRate[] = [
      makeConversion('traffic_to_leads', 0.03),
      makeConversion('leads_to_qualified', 0.22),
    ];
    expect(O.isNone(detectBottleneck(conversions))).toBe(true);
  });

  it('detects the stage with the largest gap', () => {
    const conversions: ConversionRate[] = [
      makeConversion('traffic_to_leads', 0.01),
      makeConversion('leads_to_qualified', 0.18),
    ];
    const result = detectBottleneck(conversions);
    expect(O.isSome(result) && result.value).toBe('traffic_to_leads');
  });
});

describe('bottleneckSeverity', () => {
  it('returns critical when rate < 50% of benchmark min', () => {
    expect(bottleneckSeverity(0.009, 0.02)).toBe('critical');
  });
  it('returns warning when rate >= 50% of benchmark min', () => {
    expect(bottleneckSeverity(0.015, 0.02)).toBe('warning');
  });
});
