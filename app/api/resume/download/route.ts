import { cookies } from "next/headers";
import { createServerClient } from "@insforge/sdk/ssr";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const insforge = createServerClient({ cookies: cookieStore });

    const {
      data: { user },
      error: authError,
    } = await insforge.auth.getCurrentUser();

    if (authError || !user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const filePath = `${user.id}/resume.pdf`;

    // Generate a short-lived signed URL (60 seconds is enough to make one fetch)
    const { data: signedData, error: signedError } = await insforge.storage
      .from("resumes")
      .createSignedUrl(filePath, 60);

    if (signedError || !signedData?.signedUrl) {
      // Debug: list files actually in the bucket
      const { data: listData } = await insforge.storage
        .from("resumes")
        .list(user.id as any);
      return NextResponse.json(
        {
          error: `Resume not found: ${signedError?.message || "No data"}`,
          filePath,
          bucketContents: listData,
        },
        { status: 404 }
      );
    }

    // Fetch the actual PDF bytes via the signed URL server-side
    const pdfResponse = await fetch(signedData.signedUrl);
    if (!pdfResponse.ok) {
      return new NextResponse("Failed to fetch resume from storage", {
        status: 502,
      });
    }

    const pdfBuffer = await pdfResponse.arrayBuffer();

    // Return the bytes with Content-Disposition: inline so the browser
    // renders the PDF rather than downloading it.
    return new NextResponse(pdfBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="resume.pdf"',
        "Content-Length": String(pdfBuffer.byteLength),
        // Prevent caching so the latest upload is always served
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Error serving resume:", err);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
