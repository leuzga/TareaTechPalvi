import { useState, useEffect, useCallback } from 'react';
import * as E from 'fp-ts/Either';
import { pipe } from 'fp-ts/function';
import type { DatasetKey, Dataset, DatasetMetadata } from '../domain/metrics/types';
import { parseMetricsJSON, extractDataset } from '../domain/metrics/transformers';

export interface UseDatasetResult {
  readonly data: Dataset;
  readonly metadata: DatasetMetadata | null;
  readonly selectedKey: DatasetKey;
  readonly isLoading: boolean;
  readonly error: string | null;
  readonly setSelectedKey: (key: DatasetKey) => void;
}

/** Fetches /metrics.json and exposes the selected dataset. */
export const useDataset = (initialKey: DatasetKey = 'A'): UseDatasetResult => {
  const [selectedKey, setSelectedKey] = useState<DatasetKey>(initialKey);
  const [rawJSON, setRawJSON] = useState<unknown>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    fetch('/metrics.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<unknown>;
      })
      .then((json) => {
        setRawJSON(json);
        setError(null);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Failed to load metrics');
      })
      .finally(() => setIsLoading(false));
  }, []);

  const getDataset = useCallback((): { data: Dataset; metadata: DatasetMetadata | null } => {
    const empty: { data: Dataset; metadata: DatasetMetadata | null } = { data: [], metadata: null };
    if (!rawJSON) return empty;
    return pipe(
      parseMetricsJSON(rawJSON),
      E.fold(
        () => empty,
        (json): { data: Dataset; metadata: DatasetMetadata | null } => ({
          data: extractDataset(json, selectedKey),
          metadata: json[selectedKey].metadata as DatasetMetadata,
        })
      )
    );
  }, [rawJSON, selectedKey]);

  const { data, metadata } = getDataset();

  return { data, metadata, selectedKey, isLoading, error, setSelectedKey };
};
