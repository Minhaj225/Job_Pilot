import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function BottomCTA() {
  return (
    <section className="w-full bg-gradient-to-b from-overlay-dark to-overlay">
      <div className="mx-auto max-w-[1440px] px-6 py-20 text-center">
        <h2 className="text-[32px] font-bold leading-[1.2] tracking-tight text-white md:text-[40px]">
          Your next job search can feel a
          <br />
          lot less overwhelming
        </h2>

        <p className="mx-auto mt-4 max-w-[480px] text-sm leading-relaxed text-text-muted">
          Set up your profile, upload your resume, and start finding matches in
          minutes.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground hover:bg-accent-dark transition-colors"
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 rounded-md border border-border-muted bg-surface px-5 py-2.5 text-sm font-medium text-text-primary hover:bg-surface-secondary transition-colors"
          >
            Find Your First Match
          </Link>
        </div>
      </div>
    </section>
  );
}
