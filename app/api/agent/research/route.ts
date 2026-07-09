import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@insforge/sdk/ssr";
import { cookies } from "next/headers";
import { researchCompany } from "@/agent/research";
import type { Job, Profile } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const insforge = createServerClient({ cookies: cookieStore });

    const {
      data: { user },
    } = await insforge.auth.getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { jobId } = body as { jobId: string };

    if (!jobId) {
      return NextResponse.json(
        { success: false, error: "Missing jobId" },
        { status: 400 }
      );
    }

    const { data: job, error: jobError } = await insforge.database
      .from("jobs")
      .select("*")
      .eq("id", jobId)
      .eq("user_id", user.id)
      .single();

    if (jobError || !job) {
      return NextResponse.json(
        { success: false, error: "Job not found" },
        { status: 404 }
      );
    }

    const { data: profile, error: profileError } = await insforge.database
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (profileError || !profile) {
      return NextResponse.json(
        { success: false, error: "Profile not found. Please complete your profile first." },
        { status: 404 }
      );
    }

    const result = await researchCompany(
      job as Job,
      profile as Profile,
      user.id,
      insforge
    );

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || "Research failed" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, dossier: result.dossier });
  } catch (error) {
    console.error("[agent/research]", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
