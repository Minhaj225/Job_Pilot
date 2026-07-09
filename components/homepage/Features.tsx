import Image from "next/image";

export function Features() {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-24">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          {/* Left — Text content */}
          <div>
            <h2 className="text-[32px] font-bold leading-[1.2] tracking-tight text-text-primary md:text-[40px]">
              Manage Your Job
              <br />
              Search With Ease
            </h2>

            <div className="mt-10 space-y-8">
              <div>
                <h3 className="text-base font-semibold text-text-primary">
                  Find jobs that actually fit
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  Search by title or location or paste a job link. Get matched
                  roles you can quickly scan.
                </p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-text-primary">
                  Know the Company Before You Apply
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  Stop guessing what a company is about. Matchora browses their
                  site and gives you everything you need to apply with
                  confidence.
                </p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-text-primary">
                  Keep track of every application
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  Keep a clear view of every job you&apos;ve found, tailored,
                  your activity and progress all stay in one simple place.
                </p>
              </div>
            </div>
          </div>

          {/* Right — Jobs table image */}
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
            <Image
              src="/images/jobs-lists.png"
              alt="Job listings table showing match scores, salary estimates, and source badges for companies like Vercel, Stripe, and Linear"
              width={600}
              height={500}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
