import { Check, X } from "lucide-react";
import { Job } from "@/types";

type Props = {
  job: Job;
};

export function SkillsMatch({ job }: Props) {
  const matched = job.matched_skills || [];
  const missing = job.missing_skills || [];

  if (matched.length === 0 && missing.length === 0) {
    return null;
  }

  return (
    <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-col gap-6">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
        Required Skills vs Your Profile
      </h2>
      
      {matched.length > 0 && (
        <div className="flex flex-col gap-3">
          <span className="text-sm text-text-secondary">You have</span>
          <div className="flex flex-wrap gap-2">
            {matched.map((skill, index) => (
              <div 
                key={index}
                className="inline-flex items-center gap-1.5 rounded-full bg-success-lightest px-3 py-1.5 text-xs font-medium text-success-foreground"
              >
                <Check className="h-3.5 w-3.5" />
                {skill}
              </div>
            ))}
          </div>
        </div>
      )}

      {missing.length > 0 && (
        <div className="flex flex-col gap-3">
          <span className="text-sm text-text-secondary">Gap skills</span>
          <div className="flex flex-wrap gap-2">
            {missing.map((skill, index) => (
              <div 
                key={index}
                className="inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-1.5 text-xs font-medium text-accent"
              >
                <X className="h-3.5 w-3.5" />
                {skill}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
