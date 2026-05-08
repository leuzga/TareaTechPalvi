import * as O from 'fp-ts/Option';
import { pipe } from 'fp-ts/function';
import { useMemo } from 'react';
import type { Dataset } from '@/domain/metrics/types';
import { getLatestDate, filterLast7Days, filterLast30Days } from '@/domain/trends/windows';
import { calculateBaseline, compareToBaseline } from '@/domain/trends/comparison';
import { formatNumber } from '@/utils/formatters';
import { CorrelationInsight } from './CorrelationInsight';
import { HelpBadge } from '@/components/Help/HelpBadge';

export interface SupportVsSalesProps {
  readonly data: Dataset;
}

interface MetricRow {
  readonly label: string;
  readonly current: string;
  readonly baseline: string;
  readonly up: boolean;
}

/** Support vs Sales correlation block. */
export const SupportVsSales = ({ data }: SupportVsSalesProps) => {
  const { supportRows, salesRows, ticketsUp, resolutionUp, dealsDown } = useMemo(() => {
    const latest = getLatestDate(data);
    if (!latest) return { supportRows: [], salesRows: [], ticketsUp: false, resolutionUp: false, dealsDown: false };

    const last7 = filterLast7Days(latest)(data);
    const last30 = filterLast30Days(latest)(data);

    const get = (key: Parameters<typeof calculateBaseline>[1]) => ({
      current: pipe(calculateBaseline(last7, key), O.getOrElse(() => 0)),
      baseline: pipe(calculateBaseline(last30, key), O.getOrElse(() => 0)),
    });

    const tickets = get('support_tickets_opened');
    const resolution = get('support_avg_resolution_hours');
    const deals = get('deals_won');
    const wonTotal = last30.reduce((s, d) => s + (d.deals_won ?? 0), 0);
    const lostTotal = last30.reduce((s, d) => s + (d.deals_lost ?? 0), 0);
    const winRate = wonTotal + lostTotal === 0 ? 0 : wonTotal / (wonTotal + lostTotal);
    const winRateBaseline = 0.25;

    const ticketsPct = compareToBaseline(tickets.current, tickets.baseline);
    const resolutionPct = compareToBaseline(resolution.current, resolution.baseline);
    const dealsPct = compareToBaseline(deals.current, deals.baseline);

    return {
      supportRows: [
        { label: 'Tickets opened (7d avg)', current: formatNumber(tickets.current, 1), baseline: formatNumber(tickets.baseline, 1), up: ticketsPct > 0.02 },
        { label: 'Avg resolution (7d avg h)', current: formatNumber(resolution.current, 1), baseline: formatNumber(resolution.baseline, 1), up: resolutionPct > 0.02 },
      ] satisfies MetricRow[],
      salesRows: [
        { label: 'Deals won (7d avg)', current: formatNumber(deals.current, 1), baseline: formatNumber(deals.baseline, 1), up: dealsPct > 0.02 },
        { label: 'Win rate (30d)', current: `${(winRate * 100).toFixed(1)}%`, baseline: `${(winRateBaseline * 100).toFixed(1)}%`, up: winRate > winRateBaseline },
      ] satisfies MetricRow[],
      ticketsUp: ticketsPct > 0.05,
      resolutionUp: resolutionPct > 0.05,
      dealsDown: dealsPct < -0.05,
    };
  }, [data]);

  return (
    <section aria-label="Support vs Sales Correlation">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        Support vs Sales
        <HelpBadge
          text="Correlates support team load (tickets opened, resolution time) with sales outcomes (deals won, win rate). When support is under strain, sales often suffer shortly after."
          importance="If both support metrics are rising and deals won is falling, there is a friction problem. Customers with open issues don't buy or renew."
        />
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="rounded-lg border border-gray-200 p-4 bg-white">
          <h3 className="text-sm font-semibold text-gray-600 mb-3">Support</h3>
          {supportRows.map((r) => (
            <div key={r.label} className="flex justify-between text-sm py-1 border-b border-gray-100 last:border-0">
              <span className="text-gray-600">{r.label}</span>
              <span className={r.up ? 'text-red-600 font-medium' : 'text-gray-800'}>{r.current}</span>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-gray-200 p-4 bg-white">
          <h3 className="text-sm font-semibold text-gray-600 mb-3">Sales</h3>
          {salesRows.map((r) => (
            <div key={r.label} className="flex justify-between text-sm py-1 border-b border-gray-100 last:border-0">
              <span className="text-gray-600">{r.label}</span>
              <span className={!r.up ? 'text-red-600 font-medium' : 'text-gray-800'}>{r.current}</span>
            </div>
          ))}
        </div>
      </div>
      <CorrelationInsight ticketsUp={ticketsUp} resolutionUp={resolutionUp} dealsDown={dealsDown} />
    </section>
  );
};
