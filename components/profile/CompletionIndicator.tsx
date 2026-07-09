import { AlertCircle, CheckCircle2 } from "lucide-react";
import { MissingField } from "@/types";

type Props = {
  completionPercentage: number;
  missingFields: MissingField[];
};

export function CompletionIndicator({
  completionPercentage,
  missingFields,
}: Props) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const dashoffset = circumference * (1 - completionPercentage / 100);

  const isComplete = completionPercentage === 100;

  return (
    <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex gap-3 flex-1">
          <div
            className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${
              isComplete ? "bg-success/10" : "bg-error/10"
            }`}
          >
            {isComplete ? (
              <CheckCircle2 className="h-5 w-5 text-success" />
            ) : (
              <AlertCircle className="h-5 w-5 text-error" />
            )}
          </div>
          <div>
            <h2 className="text-base font-semibold text-text-primary">
              {isComplete ? "Profile Complete" : "Profile needs attention"}
            </h2>
            <p className="text-sm text-text-secondary mt-1 max-w-md">
              {isComplete
                ? "Your profile is fully complete. You are ready to get tailored matches and generate quality resumes."
                : "Complete the missing fields to improve your chance of getting tailored matches and generating quality resumes."}
            </p>
            {!isComplete && missingFields.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-3">
                {missingFields.map((field) => (
                  <span
                    key={field}
                    className="text-xs font-semibold uppercase text-accent"
                  >
                    {field}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex-shrink-0 ml-6">
          <svg width="90" height="90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="var(--color-border-light)"
              strokeWidth="8"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke={
                isComplete ? "var(--color-success)" : "var(--color-error)"
              }
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashoffset}
              transform="rotate(-90 50 50)"
            />
            <text
              x="50"
              y="50"
              textAnchor="middle"
              dominantBaseline="central"
              fill="var(--color-text-primary)"
              style={{ fontSize: "24px", fontWeight: 600 }}
            >
              {completionPercentage}%
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
