import { useMemo } from 'react';
import type { Dataset } from '../domain/metrics/types';
import type { Alert } from '../domain/alerts/types';
import { detectAlerts } from '../domain/alerts/detection';
import { takeTop3 } from '../domain/alerts/prioritization';

/** Returns top 3 prioritized alerts for the given dataset. */
export const useAlerts = (data: Dataset): ReadonlyArray<Alert> =>
  useMemo(() => takeTop3(detectAlerts(data)), [data]);
