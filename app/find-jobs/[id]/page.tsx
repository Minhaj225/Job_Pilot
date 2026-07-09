import { cookies } from "next/headers";
import { createServerClient } from "@insforge/sdk/ssr";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JobHeader } from "@/components/job-details/JobHeader";
import { JobInfoCards } from "@/components/job-details/JobInfoCards";
import { MatchReasoning } from "@/components/job-details/MatchReasoning";
import { SkillsMatch } from "@/components/job-details/SkillsMatch";
import { JobDescription } from "@/components/job-details/JobDescription";
import { CompanyResearch } from "@/components/job-details/CompanyResearch";
import { JobActions } from "@/components/job-details/JobActions";
import { Job } from "@/types";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export default async function JobDetailsPage({ params }: Params) {
  const resolvedParams = await params;
  const jobId = resolvedParams.id;
  
  const cookieStore = await cookies();
  const insforge = createServerClient({ cookies: cookieStore });

  const {
    data: { user },
  } = await insforge.auth.getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const { data: job } = await insforge.database
    .from("jobs")
    .select("*")
    .eq("id", jobId)
    .eq("user_id", user.id)
    .single();

  if (!job) {
    notFound();
  }

  const typedJob = job as Job;

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background py-8">
        <div className="mx-auto max-w-4xl px-6 flex flex-col gap-6">
          <Link 
            href="/find-jobs" 
            className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors w-fit"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Jobs
          </Link>
          
          <JobHeader job={typedJob} />
          <JobInfoCards job={typedJob} />
          <MatchReasoning reasoning={typedJob.match_reason || ""} />
          <SkillsMatch job={typedJob} />
          <JobDescription job={typedJob} />
          <CompanyResearch jobId={typedJob.id} companyName={typedJob.company || ""} initialResearch={typedJob.company_research} />
          <JobActions job={typedJob} />
        </div>
      </main>
      <Footer />
    </>
  );
}
