import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useHelpMode } from '@/context/HelpModeContext';

interface HelpBadgeProps {
  /** Explanation shown in help mode. */
  readonly text: string;
  /** Optional importance note shown below the main text. */
  readonly importance?: string;
}

/**
 * Renders a small ⓘ badge that shows an explanatory tooltip when help mode is active.
 * Invisible when help mode is off.
 */
export const HelpBadge = ({ text, importance }: HelpBadgeProps) => {
  const { helpMode } = useHelpMode();
  if (!helpMode) return null;

  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-blue-500 text-white text-[10px] font-bold cursor-help select-none shrink-0 animate-pulse"
            aria-label="Help information"
          >
            i
          </span>
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-xs space-y-1 p-3">
          <p className="text-sm">{text}</p>
          {importance && (
            <p className="text-xs text-yellow-300 border-t border-white/20 pt-1">
              ⚡ {importance}
            </p>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
