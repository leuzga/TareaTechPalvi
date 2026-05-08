import type { FunnelData } from '@/domain/funnel/types';
import { StageCard } from './StageCard';
import { BottleneckAlert } from './BottleneckAlert';
import { formatCount } from '@/utils/formatters';
import { HelpBadge } from '@/components/Help/HelpBadge';

export interface FunnelVizProps {
  readonly funnel: FunnelData;
}

/** Horizontal funnel with conversion rates and optional bottleneck alert. */
export const FunnelViz = ({ funnel }: FunnelVizProps) => {
  const { absolutes, conversions, bottleneck } = funnel;

  const absoluteMap: Record<string, number> = {
    traffic_to_leads:   absolutes.leads,
    leads_to_qualified: absolutes.qualified,
    qualified_to_deals: absolutes.deals,
    deals_to_won:       absolutes.won,
  };

  const bottleneckConversion = bottleneck
    ? conversions.find((c) => c.stage === bottleneck)
    : null;

  return (
    <section aria-label="Funnel Diagnosis">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        Funnel Diagnosis
        <HelpBadge
          text="Shows how visitors flow through each sales stage: Traffic → Leads → Qualified → Deals → Won. Each arrow shows the conversion rate between stages vs industry benchmarks."
          importance="The highlighted stage in red is the bottleneck — the biggest drop-off. Fixing that single stage will have the highest revenue impact."
        />
      </h2>

      {/* Top row: traffic absolute */}
      <div className="flex flex-col lg:flex-row items-stretch gap-2 mb-4">
        <div className="flex flex-col items-center justify-center p-4 rounded-lg border bg-white border-gray-200 min-w-[120px]">
          <p className="text-xs text-gray-500 mb-1">Traffic</p>
          <p className="text-2xl font-bold tabular-nums text-gray-800">
            {formatCount(absolutes.traffic)}
          </p>
        </div>

        {conversions.map((c) => (
          <div key={c.stage} className="flex items-center gap-2 flex-1">
            <span className="text-gray-400 text-lg" aria-hidden>→</span>
            <StageCard conversion={c} absoluteValue={absoluteMap[c.stage] ?? 0} />
          </div>
        ))}
      </div>

      {bottleneck && bottleneckConversion && (
        <BottleneckAlert stage={bottleneck} rate={bottleneckConversion.rate} />
      )}
    </section>
  );
};
