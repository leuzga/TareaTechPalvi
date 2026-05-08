import { cn } from '@/lib/utils';
import { formatPercentage, formatCount } from '@/utils/formatters';
import type { ConversionRate } from '@/domain/funnel/types';
import { STAGE_LABELS } from '@/domain/funnel/benchmarks';

export interface StageCardProps {
  readonly conversion: ConversionRate;
  readonly absoluteValue: number;
}

/** Single funnel stage card with conversion rate and bottleneck highlight. */
export const StageCard = ({ conversion, absoluteValue }: StageCardProps) => (
  <div
    className={cn(
      'flex flex-col items-center p-4 rounded-lg border text-center',
      conversion.isBottleneck
        ? 'bg-red-50 border-red-300'
        : 'bg-white border-gray-200'
    )}
    aria-label={`${STAGE_LABELS[conversion.stage]}: ${formatPercentage(conversion.rate)}`}
  >
    <p className="text-xs text-gray-500 mb-1">{STAGE_LABELS[conversion.stage]}</p>
    <p className="text-2xl font-bold tabular-nums text-gray-800">
      {formatCount(absoluteValue)}
    </p>
    <p
      className={cn(
        'text-sm font-semibold mt-1',
        conversion.isBottleneck ? 'text-red-700' : 'text-gray-600'
      )}
    >
      {formatPercentage(conversion.rate)}
    </p>
    <p className="text-xs text-gray-400 mt-0.5">
      bench {formatPercentage(conversion.benchmark.min)}–{formatPercentage(conversion.benchmark.max)}
    </p>
  </div>
);
