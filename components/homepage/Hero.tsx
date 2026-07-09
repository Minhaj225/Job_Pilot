import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="w-full bg-gradient-to-b from-overlay-dark to-overlay">
      <div className="mx-auto max-w-[1440px] px-6 pt-20 pb-20 text-center">
        <h1 className="text-[40px] font-bold leading-[1.2] tracking-tight text-white md:text-[52px]">
          Job hunting is hard.
          <br />
          Your tools shouldn&apos;t be.
        </h1>

        <p className="mx-auto mt-5 max-w-[520px] text-base leading-relaxed text-text-muted">
          Stop applying blind. Matchora finds the jobs, researches the
          companies, and gives you everything you need to stand out.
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
