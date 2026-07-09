import { ExternalLink } from "lucide-react";
import { Job } from "@/types";

type Props = {
  job: Job;
};

export function JobActions({ job }: Props) {
  const applyUrl = job.external_apply_url || job.source_url;

  if (!applyUrl) return null;

  return (
    <a
      href={applyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-4 text-sm font-medium text-accent-foreground hover:bg-accent-dark transition-colors shadow-sm"
    >
      Apply Now at {job.company}
    </a>
  );
}
