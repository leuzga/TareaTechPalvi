import { Button } from '@/components/ui/button';
import type { DatasetKey } from '@/domain/metrics/types';
import { HelpBadge } from '@/components/Help/HelpBadge';

const DATASET_KEYS: ReadonlyArray<DatasetKey> = ['A', 'B', 'C', 'D'];

export interface DatasetSelectorProps {
  readonly selected: DatasetKey;
  readonly onChange: (key: DatasetKey) => void;
}

/** Renders A/B/C/D selector buttons with active highlight. */
export const DatasetSelector = ({ selected, onChange }: DatasetSelectorProps) => (
  <div role="group" aria-label="Select dataset" className="flex items-center gap-2">
    <HelpBadge
      text="Each button loads a different sales team dataset (A, B, C, D). Each one has 365 days of daily metrics with different behaviour patterns."
      importance="Switching datasets instantly refreshes all charts, KPIs and alerts to reflect that team's data."
    />
    {DATASET_KEYS.map((key) => (
      <Button
        key={key}
        variant={selected === key ? 'default' : 'outline'}
        size="sm"
        aria-pressed={selected === key}
        onClick={() => onChange(key)}
      >
        Dataset {key}
      </Button>
    ))}
  </div>
);
