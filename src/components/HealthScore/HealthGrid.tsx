import type { HealthScore } from '@/domain/health/types';
import { KPICard } from './KPICard';
import { HelpBadge } from '@/components/Help/HelpBadge';

export interface HealthGridProps {
  readonly scores: ReadonlyArray<HealthScore>;
}

/** 2×2 grid (desktop) / single column (mobile) of KPI cards. */
export const HealthGrid = ({ scores }: HealthGridProps) => (
  <section aria-label="Health Score KPIs">
    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
      Health Score
      <HelpBadge
        text="5 critical KPIs that summarise the overall sales health. Each card shows the current value, a trend arrow vs the previous period, and a colour-coded status (green = healthy, yellow = warning, red = critical)."
        importance="This is the first thing to check. If any card is red, that metric needs immediate attention before the meeting."
      />
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {scores.map((s) => (
        <KPICard key={s.key} score={s} />
      ))}
    </div>
  </section>
);
