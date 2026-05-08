import { useState } from 'react';
import { DatasetSelector } from '@/components/Header/DatasetSelector';
import { DateRangeSelector, type DateRange } from '@/components/Header/DateRangeSelector';
import { HealthGrid } from '@/components/HealthScore/HealthGrid';
import { FunnelViz } from '@/components/Funnel/FunnelViz';
import { AlertList } from '@/components/Alerts/AlertList';
import { SupportVsSales } from '@/components/Correlation/SupportVsSales';
import { ComparisonPage } from '@/components/Comparison/ComparisonPage';
import { useDataset } from '@/hooks/useDataset';
import { useHealthScore } from '@/hooks/useHealthScore';
import { useFunnelAnalysis } from '@/hooks/useFunnelAnalysis';
import { useAlerts } from '@/hooks/useAlerts';
import { Button } from '@/components/ui/button';
import { HelpModeToggle } from '@/components/Help/HelpModeToggle';

function App() {
  const [range, setRange] = useState<DateRange>(7);
  const [showComparison, setShowComparison] = useState(false);
  const { data, metadata, selectedKey, isLoading, error, setSelectedKey } = useDataset('A');
  const healthScores = useHealthScore(data, range);
  const funnel = useFunnelAnalysis(data, range);
  const alerts = useAlerts(data);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">

        {/* Bloque 1: Header */}
        <header className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-gray-900">Sales Dashboard</h1>
            <HelpModeToggle />
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            {!showComparison && (
              <>
                <DatasetSelector selected={selectedKey} onChange={setSelectedKey} />
                <DateRangeSelector selected={range} onChange={setRange} />
              </>
            )}
            <div className="ml-auto">
              <Button
                variant={showComparison ? 'default' : 'outline'}
                size="sm"
                aria-pressed={showComparison}
                onClick={() => setShowComparison((v) => !v)}
              >
                {showComparison ? '← Back to Dashboard' : 'Comparative Summary'}
              </Button>
            </div>
          </div>
          {!showComparison && metadata && (
            <p className="text-sm text-gray-500">
              Last update: {metadata.end_date} · {metadata.days} days
            </p>
          )}
        </header>

        {showComparison ? (
          <ComparisonPage />
        ) : (
          <>
            {isLoading && <p className="text-gray-500 text-sm">Loading dataset…</p>}
            {error && <p className="text-red-600 text-sm" role="alert">{error}</p>}

            {!isLoading && !error && (
              <>
                <HealthGrid scores={healthScores} />
                {funnel && <FunnelViz funnel={funnel} />}
                <AlertList alerts={alerts} />
                <SupportVsSales data={data} />
              </>
            )}
          </>
        )}

      </div>
    </div>
  );
}

export default App;
