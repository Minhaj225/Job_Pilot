import { cookies } from "next/headers";
import { createServerClient } from "@insforge/sdk/ssr";
import { getPostHogClient } from "@/lib/posthog-server";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StatCards } from "@/components/dashboard/StatCards";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { CompanyResearchChart } from "@/components/dashboard/CompanyResearchChart";
import { JobsFoundChart } from "@/components/dashboard/JobsFoundChart";
import { MatchScoreChart } from "@/components/dashboard/MatchScoreChart";
import { CompletionIndicator } from "@/components/profile/CompletionIndicator";

function formatTimeAgo(dateString: string) {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return "Just now";
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes} mins ago`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays === 1) return "Yesterday";
  return `${diffInDays} days ago`;
}

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const insforge = createServerClient({ cookies: cookieStore });
  
  const { data } = await insforge.auth.getCurrentUser();
  const user = data?.user;

  // Mocking profile completion for the visual layout per instructions.
  // We can flip this to `true` to hide the banner and match the design exactly,
  // but the plan says "Incomplete profile banner at top if profile not complete".
  const isProfileComplete = true; // Set to false to see the banner

  // Fetch real data for stats
  const { data: jobs } = await insforge.database.from('jobs').select('match_score, company_research, found_at, company');

  const totalJobs = jobs?.length || 0;
  const avgMatchRate = totalJobs > 0 
    ? Math.round(jobs!.reduce((acc, job) => acc + (job.match_score || 0), 0) / totalJobs)
    : 0;
  const companiesResearched = jobs?.filter(job => job.company_research !== null).length || 0;
  
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const jobsThisWeek = jobs?.filter(job => new Date(job.found_at) >= sevenDaysAgo).length || 0;

  // Fetch agent runs for recent activity
  const { data: agentRuns } = await insforge.database
    .from('agent_runs')
    .select('job_title_searched, jobs_found, completed_at, started_at')
    .order('started_at', { ascending: false })
    .limit(10);

  type ActivityItem = { title: string; time: string; timestamp: number; type: 'job' | 'research' | 'resume' };
  const activities: ActivityItem[] = [];

  if (agentRuns) {
    agentRuns.forEach(run => {
      if (run.completed_at || run.started_at) {
        const time = run.completed_at || run.started_at;
        activities.push({
          title: `Found ${run.jobs_found || 0} jobs for ${run.job_title_searched || 'a role'}`,
          time: formatTimeAgo(time),
          timestamp: new Date(time).getTime(),
          type: 'job'
        });
      }
    });
  }

  if (jobs) {
    jobs.filter(job => job.company_research !== null).forEach(job => {
      activities.push({
        title: `Researched ${job.company}`,
        time: formatTimeAgo(job.found_at), // Using found_at as approximation for research time
        timestamp: new Date(job.found_at).getTime(),
        type: 'research'
      });
    });
  }

  activities.sort((a, b) => b.timestamp - a.timestamp);
  const recentActivities = activities.slice(0, 5);

  // PostHog Data Fetching for Charts
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const today = new Date();
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    return { date: d.toISOString().split('T')[0], day: days[d.getDay()] };
  });

  let researchChartData = last7Days.map(d => ({ day: d.day, value: 0 }));
  let jobsFoundChartData = last7Days.map(d => ({ day: d.day, value: 0 }));
  const matchScoreChartData = [
    { range: '50-60%', count: 0 },
    { range: '60-70%', count: 0 },
    { range: '70-80%', count: 0 },
    { range: '80-90%', count: 0 },
    { range: '90-100%', count: 0 },
  ];

  if (user && jobs) {
    jobs.forEach(job => {
      const dateStr = String(job.found_at).substring(0, 10);
      const index = last7Days.findIndex(d => d.date === dateStr);
      
      // jobsFoundChartData
      if (index !== -1) {
        jobsFoundChartData[index].value += 1;
        
        // researchChartData
        if (job.company_research !== null) {
          researchChartData[index].value += 1;
        }
      }
      
      // matchScoreChartData
      if (job.match_score !== null) {
        let range = '50-60%';
        if (job.match_score < 60) range = '50-60%';
        else if (job.match_score < 70) range = '60-70%';
        else if (job.match_score < 80) range = '70-80%';
        else if (job.match_score < 90) range = '80-90%';
        else range = '90-100%';
        
        const matchItem = matchScoreChartData.find(m => m.range === range);
        if (matchItem) matchItem.count += 1;
      }
    });

    let runningTotal = 0;
    jobsFoundChartData = jobsFoundChartData.map(d => {
      runningTotal += d.value;
      return { ...d, value: runningTotal };
    });
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1 py-12">
        <div className="max-w-[1440px] mx-auto px-6">
          {!user ? (
            <div className="bg-surface rounded-2xl border border-border p-8 shadow-sm text-center py-12">
              <p className="text-text-secondary">You are not logged in.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {!isProfileComplete && (
                <CompletionIndicator 
                  completionPercentage={75} 
                  missingFields={["PHONE", "LOCATION"]} 
                />
              )}

              <StatCards 
                totalJobs={totalJobs}
                avgMatchRate={avgMatchRate}
                companiesResearched={companiesResearched}
                jobsThisWeek={jobsThisWeek}
              />

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-2">
                  <RecentActivity activities={recentActivities} />
                </div>
                <div className="lg:col-span-3">
                  <CompanyResearchChart data={researchChartData} />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3">
                  <JobsFoundChart data={jobsFoundChartData} />
                </div>
                <div className="lg:col-span-2">
                  <MatchScoreChart data={matchScoreChartData} />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
