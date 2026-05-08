import { Button } from '@/components/ui/button';
import { HelpBadge } from '@/components/Help/HelpBadge';

export type DateRange = 7 | 30;

export interface DateRangeSelectorProps {
  readonly selected: DateRange;
  readonly onChange: (range: DateRange) => void;
}

const OPTIONS: ReadonlyArray<{ label: string; value: DateRange }> = [
  { label: 'Last 7d', value: 7 },
  { label: 'Last 30d', value: 30 },
];

/** Toggle between 7-day and 30-day analysis windows. */
export const DateRangeSelector = ({ selected, onChange }: DateRangeSelectorProps) => (
  <div role="group" aria-label="Select date range" className="flex items-center gap-2">
    <HelpBadge
      text="Controls the analysis window for KPIs and trends. Last 7d gives a sharper recent view; Last 30d shows the broader monthly trend."
      importance="Use 7d before a meeting for a current snapshot. Use 30d to spot structural patterns over time."
    />
    {OPTIONS.map(({ label, value }) => (
      <Button
        key={value}
        variant={selected === value ? 'default' : 'outline'}
        size="sm"
        aria-pressed={selected === value}
        onClick={() => onChange(value)}
      >
        {label}
      </Button>
    ))}
  </div>
);
