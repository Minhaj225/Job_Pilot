export function StatCard({ 
  label, 
  value, 
  trendValue, 
  trendLabel 
}: { 
  label: string;
  value: string;
  trendValue?: string;
  trendLabel: string;
}) {
  return (
    <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm flex flex-col justify-between">
      <h3 className="text-sm font-medium text-text-secondary">{label}</h3>
      <div className="mt-4 text-[30px] font-semibold text-text-primary leading-[36px]">
        {value}
      </div>
      <div className="mt-4 flex items-center gap-2">
        {trendValue && (
          <span className="bg-success-lightest text-success-darker text-xs font-medium px-2 py-0.5 rounded-sm">
            {trendValue}
          </span>
        )}
        <span className="text-xs text-text-muted">{trendLabel}</span>
      </div>
    </div>
  );
}

export function StatCards({
  totalJobs,
  avgMatchRate,
  companiesResearched,
  jobsThisWeek
}: {
  totalJobs: number;
  avgMatchRate: number;
  companiesResearched: number;
  jobsThisWeek: number;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard 
        label="Total Jobs Found" 
        value={totalJobs.toString()} 
        trendLabel="Total found" 
      />
      <StatCard 
        label="Avg. Match Rate" 
        value={`${avgMatchRate}%`} 
        trendLabel="Overall average" 
      />
      <StatCard 
        label="Companies Researched" 
        value={companiesResearched.toString()} 
        trendLabel="Total researched" 
      />
      <StatCard 
        label="Jobs This Week" 
        value={jobsThisWeek.toString()} 
        trendLabel="New this week" 
      />
    </div>
  );
}
