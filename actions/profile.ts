"use server";

import { cookies } from "next/headers";
import { createServerClient } from "@insforge/sdk/ssr";
import { revalidatePath } from "next/cache";
import { Profile } from "@/types";
import { calculateCompletion } from "@/lib/profile-utils";
import { getPostHogClient } from "@/lib/posthog-server";

export async function saveProfile(data: Partial<Profile>) {
  try {
    const cookieStore = await cookies();
    const insforge = createServerClient({ cookies: cookieStore });

    const {
      data: { user },
      error: authError,
    } = await insforge.auth.getCurrentUser();

    if (authError || !user) {
      return { error: "Not authenticated" };
    }

    // Calculate completion metrics before saving
    const { percentage, missing } = calculateCompletion(data);
    const isComplete = missing.length === 0;

    const payload = {
      ...data,
      is_complete: isComplete,
      updated_at: new Date().toISOString(),
    };

    // Check if profile exists
    const { data: existingProfile } = await insforge.database
      .from("profiles")
      .select("id")
      .eq("id", user.id)
      .single();

    let dbError;
    if (existingProfile) {
      // Update existing
      const res = await insforge.database
        .from("profiles")
        .update({ ...payload, email: user.email })
        .eq("id", user.id);
      dbError = res.error;
    } else {
      // Insert new
      const res = await insforge.database
        .from("profiles")
        .insert({ id: user.id, email: user.email, ...payload });
      dbError = res.error;
    }

    if (dbError) {
      console.error("Database error saving profile:", dbError);
      return { error: "Failed to save profile data" };
    }

    // Trigger PostHog event
    const posthog = getPostHogClient();
    posthog.capture({
      distinctId: user.id,
      event: "profile_saved",
      properties: {
        completion_percentage: percentage,
        is_complete: isComplete,
      },
    });

    revalidatePath("/profile");
    return { success: true };
  } catch (err) {
    console.error("Unexpected error saving profile:", err);
    return { error: "An unexpected error occurred" };
  }
}

export async function uploadResume(formData: FormData) {
  try {
    const originalFile = formData.get("resume") as File;
    if (!originalFile) {
      return { error: "No file provided" };
    }

    if (originalFile.type !== "application/pdf") {
      return { error: "Only PDF files are allowed" };
    }

    // Force the filename to be exactly "resume.pdf".
    // This prevents the SDK from extracting local filenames (e.g. "resume (1).pdf")
    // and causing duplicate files in the bucket.
    const file = new File([originalFile], "resume.pdf", { type: originalFile.type });

    const cookieStore = await cookies();
    const insforge = createServerClient({ cookies: cookieStore });

    const {
      data: { user },
    } = await insforge.auth.getCurrentUser();

    if (!user) {
      return { error: "Not authenticated" };
    }

    const filePath = `${user.id}/resume.pdf`;

    // Delete any existing file first (ignore errors — it may not exist yet).
    // We do this because `upsert` on the InsForge SDK does not reliably overwrite;
    // it creates a new file with a suffixed name (e.g. "resume (1).pdf").
    await insforge.storage.from("resumes").remove([filePath] as any);

    // Upload as a plain Blob so no filename metadata leaks through to the SDK.
    // This guarantees the file lands at exactly `filePath`.
    const blob = new Blob([await originalFile.arrayBuffer()], { type: "application/pdf" });
    const { error: uploadError } = await insforge.storage
      .from("resumes")
      .upload(filePath, blob as any);

    if (uploadError) {
      console.error("Storage upload error:", uploadError);
      return { error: "Failed to upload resume" };
    }

    const resume_pdf_url = "/api/resume/download";

    // Check if profile exists
    const { data: existingProfile } = await insforge.database
      .from("profiles")
      .select("id")
      .eq("id", user.id)
      .single();

    let dbError;
    if (existingProfile) {
      const res = await insforge.database
        .from("profiles")
        .update({ resume_pdf_url, updated_at: new Date().toISOString() })
        .eq("id", user.id);
      dbError = res.error;
    } else {
      const res = await insforge.database
        .from("profiles")
        .insert({ 
          id: user.id, 
          email: user?.email || null, 
          resume_pdf_url, 
          updated_at: new Date().toISOString() 
        });
      dbError = res.error;
    }

    if (dbError) {
      console.error("Database error updating resume URL:", dbError);
      return { error: "Failed to update profile with resume URL" };
    }

    revalidatePath("/profile");
    return { success: true, url: resume_pdf_url };
  } catch (err) {
    console.error("Unexpected error uploading resume:", err);
    return { error: "An unexpected error occurred during upload" };
  }
}

export async function toggleLinkedInConnection(isConnected: boolean) {
  try {
    const cookieStore = await cookies();
    const insforge = createServerClient({ cookies: cookieStore });

    const {
      data: { user },
    } = await insforge.auth.getCurrentUser();

    if (!user) {
      return { error: "Not authenticated" };
    }

    const { data: existingProfile } = await insforge.database
      .from("profiles")
      .select("id")
      .eq("id", user.id)
      .single();

    let dbError;
    if (existingProfile) {
      const res = await insforge.database
        .from("profiles")
        .update({
          linkedin_connected: isConnected,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id);
      dbError = res.error;
    } else {
      const res = await insforge.database
        .from("profiles")
        .insert({
          id: user.id,
          email: user?.email || null,
          linkedin_connected: isConnected,
          updated_at: new Date().toISOString(),
        });
      dbError = res.error;
    }

    if (dbError) {
      console.error("Database error updating linkedin connection:", dbError);
      return { error: "Failed to update linkedin connection" };
    }

    revalidatePath("/profile");
    return { success: true };
  } catch (err) {
    console.error("Unexpected error toggling linkedin connection:", err);
    return { error: "An unexpected error occurred" };
  }
}
