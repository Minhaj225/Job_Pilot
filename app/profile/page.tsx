import { cookies } from "next/headers";
import { createServerClient } from "@insforge/sdk/ssr";
import { redirect } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CompletionIndicator } from "@/components/profile/CompletionIndicator";
import { ResumeUpload } from "@/components/profile/ResumeUpload";
import { ProfileForm } from "@/components/profile/ProfileForm";
import { ProfileProvider } from "@/components/profile/ProfileContext";
import { calculateCompletion } from "@/lib/profile-utils";
import { Profile } from "@/types";

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const insforge = createServerClient({ cookies: cookieStore });

  const {
    data: { user },
  } = await insforge.auth.getCurrentUser();
  
  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await insforge.database
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const { percentage, missing } = calculateCompletion(
    (profile as Partial<Profile>) || null
  );

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background py-8">
        <div className="mx-auto max-w-3xl px-6 space-y-6">
          <CompletionIndicator
            completionPercentage={percentage}
            missingFields={missing}
          />
          <ProfileProvider>
            <ResumeUpload 
              initialResumeUrl={profile?.resume_pdf_url} 
              profile={(profile as Partial<Profile>) || { email: user.email }} 
            />
            <ProfileForm initialData={(profile as Partial<Profile>) || { email: user.email }} />
          </ProfileProvider>
        </div>
      </main>
      <Footer />
    </>
  );
}
