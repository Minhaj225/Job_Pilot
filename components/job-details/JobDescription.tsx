import { FileText } from "lucide-react";
import { Job } from "@/types";

type Props = {
  job: Job;
};

export function JobDescription({ job }: Props) {
  return (
    <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-col gap-4">
      <div className="flex flex-row items-center justify-between">
        <div className="flex flex-row items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-secondary">
            <FileText className="h-4 w-4 text-text-secondary" />
          </div>
          <h2 className="text-base font-semibold text-text-primary">
            Job Description
          </h2>
        </div>
        
        {job.source_url && (
          <a
            href={job.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-surface border border-border px-3 py-1.5 text-xs font-medium text-text-primary hover:bg-surface-secondary transition-colors"
          >
            View Full Job Description
          </a>
        )}
      </div>
      <div className="text-sm font-medium text-text-primary leading-relaxed whitespace-pre-wrap">
        {job.about_role ? (
          <p>{job.about_role}</p>
        ) : (
          <p className="text-text-muted italic">No description provided.</p>
        )}
      </div>
    </div>
  );
}
