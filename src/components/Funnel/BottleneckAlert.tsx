import type { FunnelStage } from '@/domain/funnel/types';
import { STAGE_LABELS } from '@/domain/funnel/benchmarks';
import { BENCHMARKS } from '@/domain/funnel/benchmarks';
import { formatPercentage } from '@/utils/formatters';

export interface BottleneckAlertProps {
  readonly stage: FunnelStage;
  readonly rate: number;
}

/** Actionable message shown when a funnel bottleneck is detected. */
export const BottleneckAlert = ({ stage, rate }: BottleneckAlertProps) => {
  const bench = BENCHMARKS[stage];
  return (
    <div
      role="alert"
      className="flex items-start gap-2 p-4 rounded-lg bg-red-50 border border-red-300 text-red-800"
    >
      <span aria-hidden>🚨</span>
      <p className="text-sm font-medium">
        BOTTLENECK: {STAGE_LABELS[stage]}: {formatPercentage(rate)}{' '}
        (vs benchmark {formatPercentage(bench.min)}–{formatPercentage(bench.max)})
      </p>
    </div>
  );
};
