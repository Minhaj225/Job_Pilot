import Link from "next/link";
import { Building2, ExternalLink } from "lucide-react";
import { Job } from "@/types";

type Props = {
  job: Job;
};

export function JobHeader({ job }: Props) {
  const matchScore = job.match_score || 0;
  
  // Determine badge colors based on match score
  let badgeBg = "bg-surface-secondary";
  let badgeText = "text-text-secondary";
  
  if (matchScore >= 70) {
    badgeBg = "bg-success-lightest";
    badgeText = "text-success-foreground";
  } else if (matchScore >= 50) {
    badgeBg = "bg-warning/10";
    badgeText = "text-warning";
  }

  return (
    <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
      <div className="flex flex-row items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-secondary">
          <Building2 className="h-8 w-8 text-text-muted" />
        </div>
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-bold text-text-primary">{job.title}</h1>
          <div className="flex flex-row items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-text-secondary">{job.company}</span>
            <span className="text-text-muted">•</span>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${badgeBg} ${badgeText}`}>
              {matchScore}% Match Score
            </span>
          </div>
        </div>
      </div>
      
      {job.source_url && (
        <a 
          href={job.source_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-surface border border-border px-4 py-2 text-sm font-medium text-text-primary hover:bg-surface-secondary shrink-0 transition-colors"
        >
          <ExternalLink className="h-4 w-4" />
          View Job Post
        </a>
      )}
    </div>
  );
}
