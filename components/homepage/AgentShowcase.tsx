import Image from "next/image";

export function AgentShowcase() {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-24">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          {/* Left — Agent log image */}
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
            <Image
              src="/images/agent_log.png"
              alt="Agent log showing Matchora initializing, scanning for matching roles, filtering by salary, tailoring resume for Stripe, and generating cover letter"
              width={600}
              height={500}
              className="w-full"
            />
          </div>

          {/* Right — Text content */}
          <div>
            <h2 className="text-[32px] font-bold leading-[1.2] tracking-tight text-text-primary md:text-[40px]">
              Apply With More
              <br />
              Confidence, Every Time
            </h2>

            <div className="mt-10 space-y-8">
              <div>
                <h3 className="text-base font-semibold text-text-primary">
                  Understand your match score
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  See how your profile lines up with each role before you apply.
                  Get a clear breakdown of what fits and what&apos;s missing.
                </p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-text-primary">
                  AI-Powered Job Matching
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  Stop guessing which jobs are worth applying to. Matchora
                  scores every role against your actual skills so you focus on
                  the ones that matter.
                </p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-text-primary">
                  Focus on the right roles
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  Filter out low fit jobs and stay on the ones that actually
                  matter. Spend less time sorting and more time applying.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
