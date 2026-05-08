/**
 * Comparative summary page across all 4 datasets.
 * Data sourced from README.md analysis.
 */
import { HelpBadge } from '@/components/Help/HelpBadge';

interface RankEntry {
  readonly dataset: string;
  readonly value: string;
  readonly medal: string;
  readonly note?: string;
}

interface DatasetProfile {
  readonly key: string;
  readonly label: string;
  readonly profile: string;
  readonly strengths: ReadonlyArray<string>;
  readonly weaknesses: ReadonlyArray<string>;
  readonly actions: ReadonlyArray<{ readonly severity: 'critical' | 'warning' | 'healthy'; readonly text: string }>;
}

const RANKING_SECTIONS: ReadonlyArray<{ title: string; entries: RankEntry[] }> = [
  {
    title: '💰 Revenue Potential (Deals Won)',
    entries: [
      { dataset: 'C', value: '156 deals', medal: '🥇', note: '5.3/day' },
      { dataset: 'D', value: '104 deals', medal: '🥈', note: '2.8/day' },
      { dataset: 'B', value: '103 deals', medal: '🥉', note: '2.6/day' },
      { dataset: 'A', value: '74 deals', medal: '4.', note: '3.0/day' },
    ],
  },
  {
    title: '📈 Win Rate (%)',
    entries: [
      { dataset: 'C', value: '39.6%', medal: '🥇' },
      { dataset: 'A', value: '31.2%', medal: '🥈' },
      { dataset: 'D', value: '27.1%', medal: '🥉' },
      { dataset: 'B', value: '26.5%', medal: '4.' },
    ],
  },
  {
    title: '🧹 Pipeline Health (Stale Deals)',
    entries: [
      { dataset: 'C', value: '84 ↓', medal: '🥇' },
      { dataset: 'B', value: '87 →', medal: '🥈' },
      { dataset: 'D', value: '87 →', medal: '🥉' },
      { dataset: 'A', value: '180 ↑', medal: '4.', note: 'WORST' },
    ],
  },
  {
    title: '⚡ Response Speed',
    entries: [
      { dataset: 'A', value: '32m', medal: '🥇' },
      { dataset: 'B', value: '33m', medal: '🥈' },
      { dataset: 'C', value: '33m', medal: '🥉' },
      { dataset: 'D', value: '41m', medal: '4.', note: 'CRITICAL' },
    ],
  },
  {
    title: '🎯 Qualified Rate',
    entries: [
      { dataset: 'B', value: '54.0%', medal: '🥇' },
      { dataset: 'C', value: '54.0%', medal: '🥈' },
      { dataset: 'A', value: '52.9%', medal: '🥉' },
      { dataset: 'D', value: '49.9%', medal: '4.' },
    ],
  },
];

const DATASET_PROFILES: ReadonlyArray<DatasetProfile> = [
  {
    key: 'A',
    label: 'Dataset A',
    profile: 'Clogged Pipeline — High volume, high waste',
    strengths: ['High win rate (31.2%)', 'Good volume (369 deals)', 'Acceptable response time (32m)'],
    weaknesses: ['180 stale deals (WORST)', 'Funnel win rate 13.9% (WORST)', 'Very low final conversion'],
    actions: [
      { severity: 'critical', text: 'URGENT: Clear 180 stale deals this week' },
      { severity: 'warning', text: 'Review deal creation criteria (too permissive)' },
      { severity: 'healthy', text: 'Maintain 31% win rate on deals that do close' },
    ],
  },
  {
    key: 'B',
    label: 'Dataset B',
    profile: 'Clean Volume — Efficient but conservative',
    strengths: ['Best qualified rate (54.0%)', 'Clean pipeline (87 stale deals)', 'No critical alerts'],
    weaknesses: ['Low win rate (26.5%)', 'Lower volume (350 deals)', 'Low deals won (2.6/day)'],
    actions: [
      { severity: 'warning', text: 'Increase closing aggressiveness (from 26.5% to 30%+)' },
      { severity: 'healthy', text: 'Replicate qualification process to other datasets' },
      { severity: 'healthy', text: 'Keep pipeline clean (87 stale is manageable)' },
    ],
  },
  {
    key: 'C',
    label: 'Dataset C',
    profile: 'Closing Machine — Best overall performance',
    strengths: ['BEST win rate (39.6%)', 'Most deals won (156)', '5.3 deals/day (BEST)'],
    weaknesses: ['Qualified→Deals low (57.8%)', '84 stale deals', ''],
    actions: [
      { severity: 'warning', text: 'Fix Qualified→Deals bottleneck (57.8% vs 60-70%)' },
      { severity: 'healthy', text: 'Document closing process (39.6% is excellent)' },
      { severity: 'healthy', text: 'Replicate approach to all datasets' },
    ],
  },
  {
    key: 'D',
    label: 'Dataset D',
    profile: 'Speed Problem — Response time kills conversion',
    strengths: ['Acceptable win rate (27.1%)', 'Balanced funnel', 'Clean pipeline (87 stale)'],
    weaknesses: ['Response time 41m (CRITICAL)', 'Worst qualified rate (49.9%)', 'Lower overall volume'],
    actions: [
      { severity: 'critical', text: 'URGENT: Reduce response time from 41m to <30m' },
      { severity: 'warning', text: 'Implement automatic alerts for new leads' },
      { severity: 'warning', text: 'Review qualification process (49.9% is the lowest)' },
    ],
  },
];

const SEVERITY_CLASSES: Record<DatasetProfile['actions'][number]['severity'], string> = {
  critical: 'text-red-600',
  warning: 'text-yellow-600',
  healthy: 'text-green-600',
};

const SEVERITY_ICONS: Record<DatasetProfile['actions'][number]['severity'], string> = {
  critical: '🔴',
  warning: '🟡',
  healthy: '🟢',
};

/** Full comparative summary page with rankings and per-dataset profiles. */
export const ComparisonPage = () => (
  <div className="space-y-10">

    {/* Global metrics table */}
    <section>
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        Executive Summary — Key Metrics
        <HelpBadge
          text="Side-by-side comparison of all 4 datasets across every key metric. Colour codes match the dashboard: green = healthy, yellow = warning, red = critical."
          importance="Use this table to quickly spot which dataset performs best in each dimension and where each team needs to focus."
        />
      </h2>
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">Metric</th>
              <th className="px-4 py-3 text-center">Dataset A</th>
              <th className="px-4 py-3 text-center">Dataset B</th>
              <th className="px-4 py-3 text-center">Dataset C</th>
              <th className="px-4 py-3 text-center">Dataset D</th>
              <th className="px-4 py-3 text-center text-gray-400">Benchmark</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr className="bg-gray-50 font-semibold text-xs text-gray-500">
              <td className="px-4 py-2" colSpan={6}>HEALTH SCORE</td>
            </tr>
            <tr>
              <td className="px-4 py-2 text-gray-700">Win Rate 30d</td>
              <td className="px-4 py-2 text-center text-green-600 font-medium">31.2% 🟢</td>
              <td className="px-4 py-2 text-center text-green-600 font-medium">26.5% 🟢</td>
              <td className="px-4 py-2 text-center text-green-600 font-medium">39.6% 🟢</td>
              <td className="px-4 py-2 text-center text-green-600 font-medium">27.1% 🟢</td>
              <td className="px-4 py-2 text-center text-gray-400">&gt;25%</td>
            </tr>
            <tr>
              <td className="px-4 py-2 text-gray-700">Response Time Avg</td>
              <td className="px-4 py-2 text-center text-green-600 font-medium">32m 🟢</td>
              <td className="px-4 py-2 text-center text-green-600 font-medium">33m 🟢</td>
              <td className="px-4 py-2 text-center text-green-600 font-medium">33m 🟢</td>
              <td className="px-4 py-2 text-center text-yellow-600 font-medium">41m 🟡</td>
              <td className="px-4 py-2 text-center text-gray-400">&lt;30m</td>
            </tr>
            <tr>
              <td className="px-4 py-2 text-gray-700">Deals (30d)</td>
              <td className="px-4 py-2 text-center text-green-600 font-medium">369 🟢</td>
              <td className="px-4 py-2 text-center text-green-600 font-medium">350 🟢</td>
              <td className="px-4 py-2 text-center text-green-600 font-medium">362 🟢</td>
              <td className="px-4 py-2 text-center text-green-600 font-medium">331 🟢</td>
              <td className="px-4 py-2 text-center text-gray-400">—</td>
            </tr>
            <tr>
              <td className="px-4 py-2 text-gray-700">Stale Deals Today</td>
              <td className="px-4 py-2 text-center text-red-600 font-medium">180 🔴</td>
              <td className="px-4 py-2 text-center text-red-600 font-medium">87 🔴</td>
              <td className="px-4 py-2 text-center text-red-600 font-medium">84 🔴</td>
              <td className="px-4 py-2 text-center text-red-600 font-medium">87 🔴</td>
              <td className="px-4 py-2 text-center text-gray-400">&lt;10</td>
            </tr>
            <tr className="bg-gray-50 font-semibold text-xs text-gray-500">
              <td className="px-4 py-2" colSpan={6}>FUNNEL (conversion)</td>
            </tr>
            <tr>
              <td className="px-4 py-2 text-gray-700">Traffic → Leads</td>
              <td className="px-4 py-2 text-center">2.5%</td>
              <td className="px-4 py-2 text-center">2.4%</td>
              <td className="px-4 py-2 text-center">2.6%</td>
              <td className="px-4 py-2 text-center">2.4%</td>
              <td className="px-4 py-2 text-center text-gray-400">2-5%</td>
            </tr>
            <tr>
              <td className="px-4 py-2 text-gray-700">Leads → Qualified</td>
              <td className="px-4 py-2 text-center">52.9%</td>
              <td className="px-4 py-2 text-center">54.0%</td>
              <td className="px-4 py-2 text-center">54.0%</td>
              <td className="px-4 py-2 text-center">49.9%</td>
              <td className="px-4 py-2 text-center text-gray-400">20-25%</td>
            </tr>
            <tr>
              <td className="px-4 py-2 text-gray-700">Qualified → Deals</td>
              <td className="px-4 py-2 text-center">60.7%</td>
              <td className="px-4 py-2 text-center">60.6%</td>
              <td className="px-4 py-2 text-center text-yellow-600 font-medium">57.8% ⚠️</td>
              <td className="px-4 py-2 text-center">60.7%</td>
              <td className="px-4 py-2 text-center text-gray-400">60-70%</td>
            </tr>
            <tr>
              <td className="px-4 py-2 text-gray-700">Deals → Won</td>
              <td className="px-4 py-2 text-center text-red-600 font-medium">13.9% 🔴</td>
              <td className="px-4 py-2 text-center text-green-600 font-medium">16.2%</td>
              <td className="px-4 py-2 text-center text-green-600 font-medium">26.0% 🟢</td>
              <td className="px-4 py-2 text-center">17.0%</td>
              <td className="px-4 py-2 text-center text-gray-400">20-30%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    {/* Rankings */}
    <section>
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        🏆 Ranking by Dimension
        <HelpBadge
          text="Each card ranks the 4 datasets for one specific dimension. 🥇 = best, 4. = worst."
          importance="Identify which dataset is the role model for each skill. Adopt those specific practices in the underperforming datasets."
        />
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {RANKING_SECTIONS.map((section) => (
          <div key={section.title} className="rounded-lg border border-gray-200 p-4 bg-white">
            <h3 className="font-semibold text-sm mb-3 text-gray-700">{section.title}</h3>
            <ol className="space-y-1">
              {section.entries.map((entry) => (
                <li key={entry.dataset} className="flex items-center gap-2 text-sm">
                  <span className="w-6">{entry.medal}</span>
                  <span className="font-medium w-20">Dataset {entry.dataset}</span>
                  <span className="text-gray-600">{entry.value}</span>
                  {entry.note && (
                    <span className="text-xs text-gray-400 ml-auto">{entry.note}</span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>

    {/* Per-dataset profiles */}
    <section>
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        🎯 Dataset Analysis
        <HelpBadge
          text="One card per dataset summarising its profile, strengths, weaknesses and the 3 prioritised actions to take."
          importance="The action items are ranked by severity. Red actions need to happen this week; yellow this month; green are maintenance tasks."
        />
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DATASET_PROFILES.map((ds) => (
          <div key={ds.key} className="rounded-lg border border-gray-200 bg-white p-5 space-y-4">
            <div>
              <h3 className="font-bold text-base">{ds.label}</h3>
              <p className="text-sm text-gray-500 italic">{ds.profile}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="font-medium text-green-700 mb-1">Strengths</p>
                <ul className="space-y-1">
                  {ds.strengths.filter(Boolean).map((s) => (
                    <li key={s} className="text-gray-700">✅ {s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-medium text-red-700 mb-1">Weaknesses</p>
                <ul className="space-y-1">
                  {ds.weaknesses.filter(Boolean).map((w) => (
                    <li key={w} className="text-gray-700">⚠️ {w}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <p className="font-medium text-gray-700 text-sm mb-2">Action focus</p>
              <ol className="space-y-1">
                {ds.actions.map((a, i) => (
                  <li key={i} className={`text-sm ${SEVERITY_CLASSES[a.severity]}`}>
                    {SEVERITY_ICONS[a.severity]} {a.text}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Strategic recommendation */}
    <section className="rounded-lg border border-blue-200 bg-blue-50 p-5">
      <h2 className="text-lg font-semibold text-blue-800 mb-3">💡 "Best of Breed" Strategy</h2>
      <p className="text-sm text-blue-700 mb-3">Combine the best of each dataset:</p>
      <ul className="space-y-2 text-sm text-blue-800">
        <li>🔴 <strong>Speed (Dataset A/B/C):</strong> Keep response time &lt;33m like Datasets A/B/C</li>
        <li>📈 <strong>Closing (Dataset C):</strong> Adopt Dataset C's closing process (39.6% win rate)</li>
        <li>🧹 <strong>Qualification (Dataset B/C):</strong> Apply the 54% qualified rate from Datasets B/C</li>
        <li>🎯 <strong>Pipeline (Dataset C):</strong> Keep stale deals below 84 like Dataset C</li>
      </ul>
    </section>

  </div>
);
