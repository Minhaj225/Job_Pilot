import { Sparkles } from "lucide-react";

type Props = {
  reasoning: string;
};

export function MatchReasoning({ reasoning }: Props) {
  if (!reasoning) return null;

  return (
    <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-col gap-4">
      <div className="flex flex-row items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success-lightest">
          <Sparkles className="h-4 w-4 text-success-foreground" />
        </div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
          AI Match Reasoning
        </h2>
      </div>
      <p className="text-sm font-medium text-text-primary leading-relaxed">
        {reasoning}
      </p>
    </div>
  );
}
