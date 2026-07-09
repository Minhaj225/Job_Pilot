import { DollarSign, MapPin, Briefcase, Calendar } from "lucide-react";
import { Job } from "@/types";

type Props = {
  job: Job;
};

export function JobInfoCards({ job }: Props) {
  const cards = [
    {
      label: "SALARY EST.",
      value: job.salary || "Not provided",
      icon: <DollarSign className="h-5 w-5 text-success-foreground" />,
      iconBg: "bg-success-lightest",
    },
    {
      label: "LOCATION",
      value: job.location || "Not provided",
      icon: <MapPin className="h-5 w-5 text-info-foreground" />,
      iconBg: "bg-info-lightest",
    },
    {
      label: "JOB TYPE",
      value: job.job_type || "—",
      icon: <Briefcase className="h-5 w-5 text-accent" />,
      iconBg: "bg-accent-light",
    },
    {
      label: "DATE FOUND",
      value: new Date(job.found_at).toLocaleDateString(undefined, { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      }),
      icon: <Calendar className="h-5 w-5 text-text-secondary" />,
      iconBg: "bg-surface-secondary",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <div key={index} className="bg-surface border border-border rounded-2xl p-4 shadow-sm flex flex-row items-center gap-4">
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${card.iconBg}`}>
            {card.icon}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-text-primary">{card.value}</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary mt-0.5">{card.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
