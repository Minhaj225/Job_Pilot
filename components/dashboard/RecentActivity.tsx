type ActivityProps = {
  title: string;
  time: string;
  type: 'job' | 'research' | 'resume';
};

export function RecentActivity({ activities }: { activities: ActivityProps[] }) {
  return (
    <div className="bg-surface rounded-2xl border border-border shadow-sm flex flex-col h-full">
      <div className="p-6 border-b border-border">
        <h3 className="text-base font-semibold text-text-primary">Recent Activity</h3>
      </div>
      <div className="p-6 relative flex-1">
        {activities.length > 0 && <div className="absolute left-[31px] top-10 bottom-10 w-px bg-border-light" />}
        <div className="space-y-8 relative">
          {activities.length > 0 ? activities.map((item, i) => (
            <div key={i} className="flex gap-4">
              <div className="relative mt-0.5 flex-shrink-0 z-10">
                {item.type === 'resume' && (
                  <div className="flex items-center justify-center h-4 w-4 rounded-full bg-accent-light outline outline-2 outline-white">
                    <div className="h-2 w-2 rounded-full bg-accent" />
                  </div>
                )}
                {item.type === 'research' && (
                  <div className="flex items-center justify-center h-4 w-4 rounded-full bg-info-light outline outline-2 outline-white">
                    <div className="h-2 w-2 rounded-full bg-info" />
                  </div>
                )}
                {item.type === 'job' && (
                  <div className="flex items-center justify-center h-4 w-4 rounded-full bg-success-light outline outline-2 outline-white">
                    <div className="h-2 w-2 rounded-full bg-success-alt" />
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">{item.title}</p>
                <p className="text-xs text-text-muted mt-1">{item.time}</p>
              </div>
            </div>
          )) : (
            <p className="text-sm text-text-muted">No recent activity.</p>
          )}
        </div>
      </div>
    </div>
  );
}
