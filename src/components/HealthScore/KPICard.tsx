import { match } from 'ts-pattern';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import type { HealthScore } from '@/domain/health/types';
import { getColorByHealth } from '@/utils/colors';
import { formatPercentage, formatMinutes, formatCount, formatDays } from '@/utils/formatters';
import { HelpBadge } from '@/components/Help/HelpBadge';

const KPI_HELP: Record<string, { text: string; importance: string }> = {
  win_rate: {
    text: 'Percentage of closed deals that were won. Calculated over the last 30 days. Green = >25%, Yellow = 15-25%, Red = <15%.',
    importance: 'A falling win rate means the team is losing more deals. Find out why before it compounds.',
  },
  avg_response_time: {
    text: 'Average minutes to first response to a new lead. Calculated over the last 7 days. Green = <30m, Yellow = 30-45m, Red = >45m.',
    importance: 'Every minute of delay reduces conversion probability. Response time is the single fastest lever to pull.',
  },
  deals_created: {
    text: 'Total new deals created in the last 7 days, compared to the weekly average of the prior month.',
    importance: 'This is the pipeline fuel. If deals created drops, revenue will drop in 30-60 days.',
  },
  stale_deals: {
    text: 'Open deals that have had no activity for more than 60 days. Lower is better. Green = <5, Yellow = 5-10, Red = >10.',
    importance: 'Stale deals inflate the pipeline and create false confidence. They should be closed or re-activated.',
  },
  avg_deal_cycle_days: {
    text: 'Average days between opening a deal and closing it (won or lost). Calculated over the selected window. Green = <30d, Yellow = 30-60d, Red = >60d.',
    importance: 'A growing cycle means deals are getting stuck. Cross-reference with stale deals — if both rise together, the pipeline has a structural problem.',
  },
};

const TrendArrow = ({ trend }: { trend: HealthScore['trend'] }) =>
  match(trend)
    .with('up',     () => <span aria-label="trending up">↑</span>)
    .with('down',   () => <span aria-label="trending down">↓</span>)
    .with('stable', () => <span aria-label="stable">→</span>)
    .exhaustive();

const formatValue = (value: number, unit: HealthScore['unit']): string =>
  match(unit)
    .with('percentage', () => formatPercentage(value))
    .with('minutes',    () => formatMinutes(value))
    .with('count',      () => formatCount(value))
    .with('days',       () => formatDays(value))
    .exhaustive();

export interface KPICardProps {
  readonly score: HealthScore;
}

/** Displays a single KPI with value, trend arrow and health colour. */
export const KPICard = ({ score }: KPICardProps) => {
  const colors = getColorByHealth(score.status);
  return (
    <Card className={cn('border', colors.bg, colors.border)}>
      <CardContent className="p-6 flex flex-col gap-2">
        <p className="text-sm text-gray-500 flex items-center gap-1">
          {score.label}
          {KPI_HELP[score.key] && (
            <HelpBadge text={KPI_HELP[score.key].text} importance={KPI_HELP[score.key].importance} />
          )}
        </p>
        <p className={cn('text-4xl font-bold tabular-nums', colors.text)}>
          {formatValue(score.value, score.unit)}
          {' '}
          <span className="text-xl">
            <TrendArrow trend={score.trend} />
          </span>
        </p>
        <p className="text-xs text-gray-400">
          baseline {formatValue(score.baseline, score.unit)}
        </p>
      </CardContent>
    </Card>
  );
};
