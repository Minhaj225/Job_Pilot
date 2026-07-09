import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { createAuthActions } from "@insforge/sdk/ssr";
import { getPostHogClient } from "@/lib/posthog-server";

function getBaseUrl() {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("insforge_code");
  const cookieStore = await cookies();
  const verifier = cookieStore.get("insforge_code_verifier")?.value;
  
  if (!code || !verifier) {
    getPostHogClient().capture({
      distinctId: "anonymous",
      event: "oauth_login_failed",
      properties: { reason: "missing_code_or_verifier" },
    });
    return NextResponse.redirect(new URL("/login?error=oauth", request.url));
  }

  const response = NextResponse.redirect(new URL("/dashboard", request.url));
  
  const auth = createAuthActions({
    requestCookies: request.cookies,
    responseCookies: response.cookies,
  });
  
  const { data: sessionData, error } = await auth.exchangeOAuthCode(code, verifier);
  if (error) {
    console.error("Error exchanging OAuth code", error);
    getPostHogClient().capture({
      distinctId: "anonymous",
      event: "oauth_login_failed",
      properties: { reason: "code_exchange_error" },
    });
    return NextResponse.redirect(new URL("/login?error=oauth", request.url));
  }

  const userId = sessionData?.user?.id ?? "anonymous";
  const posthog = getPostHogClient();
  posthog.capture({
    distinctId: userId,
    event: "oauth_login_completed",
    properties: {
      provider: (sessionData?.user?.metadata as Record<string, unknown>)?.provider ?? "unknown",
    },
  });
  posthog.identify({
    distinctId: userId,
    properties: {
      email: sessionData?.user?.email,
    },
  });

  // Clear the verifier cookie after successful exchange
  response.cookies.delete("insforge_code_verifier");

  return response;
}
