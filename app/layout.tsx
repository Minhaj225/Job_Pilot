import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PostHogProvider } from "@/lib/posthog-client";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Matchora — AI-Powered Job Hunting Assistant",
  description:
    "Find jobs, score matches against your profile, and research companies — all powered by AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <PostHogProvider>
        <body className="min-h-full flex flex-col">{children}</body>
      </PostHogProvider>
    </html>
  );
}
