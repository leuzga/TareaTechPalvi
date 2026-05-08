export interface CorrelationInsightProps {
  readonly ticketsUp: boolean;
  readonly resolutionUp: boolean;
  readonly dealsDown: boolean;
}

/** Shows the friction alert only when support is degraded and deals are falling. */
export const CorrelationInsight = ({
  ticketsUp,
  resolutionUp,
  dealsDown,
}: CorrelationInsightProps) => {
  if (!(ticketsUp && resolutionUp && dealsDown)) return null;
  return (
    <div
      role="alert"
      className="flex items-start gap-2 p-4 rounded-lg bg-yellow-50 border border-yellow-300 text-yellow-800"
    >
      <span aria-hidden>💡</span>
      <p className="text-sm font-medium">Support friction is impacting sales</p>
    </div>
  );
};
