import { match } from 'ts-pattern';
import { cn } from '@/lib/utils';
import type { Alert } from '@/domain/alerts/types';

const severityIcon = (severity: Alert['severity']): string =>
  match(severity)
    .with('critical', () => '🔴')
    .with('warning',  () => '🟡')
    .with('info',     () => '🟢')
    .exhaustive();

const severityClasses = (severity: Alert['severity']): string =>
  match(severity)
    .with('critical', () => 'bg-red-50 border-red-200 text-red-800')
    .with('warning',  () => 'bg-yellow-50 border-yellow-200 text-yellow-800')
    .with('info',     () => 'bg-green-50 border-green-200 text-green-800')
    .exhaustive();

export interface AlertItemProps {
  readonly alert: Alert;
}

/** Single actionable alert row. */
export const AlertItem = ({ alert }: AlertItemProps) => (
  <div
    role="listitem"
    className={cn('flex items-start gap-3 p-4 rounded-lg border', severityClasses(alert.severity))}
  >
    <span aria-hidden>{severityIcon(alert.severity)}</span>
    <p className="text-sm font-medium">{alert.message}</p>
  </div>
);
