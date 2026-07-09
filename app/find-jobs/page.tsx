import { cookies } from "next/headers";
import { createServerClient } from "@insforge/sdk/ssr";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SearchControls } from "@/components/find-jobs/SearchControls";
import { JobList } from "@/components/find-jobs/JobList";

export default async function FindJobsPage() {
  const cookieStore = await cookies();
  const insforge = createServerClient({ cookies: cookieStore });

  const {
    data: { user },
  } = await insforge.auth.getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const { data: jobs } = await insforge.database
    .from("jobs")
    .select("*")
    .eq("user_id", user.id)
    .order("found_at", { ascending: false });

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background py-8">
        <div className="mx-auto max-w-5xl px-6">
          <SearchControls />
          <JobList initialJobs={jobs || []} />
        </div>
      </main>
      <Footer />
    </>
  );
}
