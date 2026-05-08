import { useMemo } from 'react';
import * as O from 'fp-ts/Option';
import type { Dataset } from '../domain/metrics/types';
import type { FunnelData } from '../domain/funnel/types';
import { calculateAbsolutes, calculateAllConversions } from '../domain/funnel/analysis';
import { detectBottleneck } from '../domain/funnel/bottleneck';
import { getLatestDate, filterLast7Days, filterLast30Days } from '../domain/trends/windows';
import type { DateRange } from '../components/Header/DateRangeSelector';

/** Computes funnel conversions and bottleneck detection for the selected window. */
export const useFunnelAnalysis = (data: Dataset, range: DateRange = 7): FunnelData | null =>
  useMemo(() => {
    const latest = getLatestDate(data);
    if (!latest) return null;

    const window = range === 7 ? filterLast7Days(latest)(data) : filterLast30Days(latest)(data);
    const conversions = calculateAllConversions(window);
    const bottleneck = O.toNullable(detectBottleneck(conversions));

    return {
      absolutes: calculateAbsolutes(window),
      conversions,
      bottleneck,
    };
  }, [data, range]);
