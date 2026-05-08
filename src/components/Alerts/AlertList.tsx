import type { Alert } from '@/domain/alerts/types';
import { AlertItem } from './AlertItem';
import { HelpBadge } from '@/components/Help/HelpBadge';

export interface AlertListProps {
  readonly alerts: ReadonlyArray<Alert>;
}

/** Top-3 prioritized alert list. */
export const AlertList = ({ alerts }: AlertListProps) => (
  <section aria-label="Actionable Alerts">
    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
      Top Risks
      <HelpBadge
        text="Up to 3 auto-detected alerts, sorted by severity. Red = metric is >20% worse than baseline, Yellow = 10-20% worse. Each message tells you exactly what action to take."
        importance="These are your talking points for the meeting. Start with the red ones — they represent revenue at risk right now."
      />
    </h2>
    {alerts.length === 0 ? (
      <p className="text-sm text-gray-500">No critical alerts — all metrics within baseline.</p>
    ) : (
      <div role="list" className="flex flex-col gap-3">
        {alerts.map((a) => (
          <AlertItem key={a.metric} alert={a} />
        ))}
      </div>
    )}
  </section>
);
