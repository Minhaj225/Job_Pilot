"use server";

import { createServerClient } from "@insforge/sdk/ssr";
import { cookies } from "next/headers";
import { searchJobs } from "@/lib/adzuna";
import { scoreJobMatches } from "@/lib/gemini";
import { revalidatePath } from "next/cache";

export async function discoverJobs(title: string, location: string) {
  const cookieStore = await cookies();
  const insforge = createServerClient({ cookies: cookieStore });

  const {
    data: { user },
  } = await insforge.auth.getCurrentUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  // Fetch user profile
  const { data: profile } = await insforge.database
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) {
    throw new Error("Profile not found. Please complete your profile first.");
  }

  // 1. Create agent_run record first
  const { data: run, error: runError } = await insforge.database
    .from("agent_runs")
    .insert({
      user_id: user.id,
      status: "running",
      job_title_searched: title,
      location_searched: location,
      jobs_found: 0,
      started_at: new Date().toISOString()
    })
    .select("id")
    .single();

  if (runError || !run) {
    console.error("Error creating agent run:", runError);
    throw new Error("Failed to start job search");
  }

  const runId = run.id;

  // 2. Fetch from Adzuna
  const adzunaJobs = await searchJobs(title, location);

  if (adzunaJobs.length === 0) {
    await insforge.database.from("agent_runs").update({
      status: "completed",
      completed_at: new Date().toISOString(),
      jobs_found: 0
    }).eq("id", runId);
    return { success: true, count: 0 };
  }

  // 3. Score jobs in a single batch with Gemini
  const jobsToScore = adzunaJobs.map(j => ({
    id: j.id,
    title: j.title,
    company: j.company.display_name,
    description: j.description
  }));

  const batchedScores = await scoreJobMatches(jobsToScore, profile);
  
  const scoreMap = new Map(batchedScores.map(s => [s.jobId, s]));

  const validScoredJobs = adzunaJobs.map(job => ({
    job,
    score: scoreMap.get(job.id)
  })).filter((sj): sj is { job: typeof sj.job, score: NonNullable<typeof sj.score> } => sj.score != null);

  if (validScoredJobs.length === 0) {
    await insforge.database.from("agent_runs").update({
      status: "completed",
      completed_at: new Date().toISOString(),
      jobs_found: 0
    }).eq("id", runId);
    return { success: true, count: 0 };
  }

  // 4. Map to DB schema
  const dbRecords = validScoredJobs.map(({ job, score }) => ({
    user_id: user.id,
    run_id: runId,
    source: "search",
    source_url: job.redirect_url,
    external_apply_url: job.redirect_url,
    title: job.title,
    company: job.company.display_name,
    location: job.location.display_name,
    salary: job.salary_min
      ? `₹${+(job.salary_min / 100000).toFixed(1)}L - ₹${+(job.salary_max! / 100000).toFixed(1)}L`
      : null,
    job_type: job.contract_type || "fulltime",
    about_role: job.description,
    match_score: score.matchScore,
    match_reason: score.matchReason,
    matched_skills: score.matchedSkills,
    missing_skills: score.missingSkills,
    found_at: new Date().toISOString(),
  }));

  // 5. Save to DB
  const { error } = await insforge.database.from("jobs").insert(dbRecords);

  if (error) {
    console.error("Error saving jobs to DB:", error);
    await insforge.database.from("agent_runs").update({
      status: "failed",
      completed_at: new Date().toISOString()
    }).eq("id", runId);
    throw new Error("Failed to save jobs to database");
  }

  // 6. Update agent_run with total count
  await insforge.database.from("agent_runs").update({
    status: "completed",
    jobs_found: dbRecords.length,
    completed_at: new Date().toISOString()
  }).eq("id", runId);

  revalidatePath("/find-jobs");
  return { success: true, count: dbRecords.length };
}
