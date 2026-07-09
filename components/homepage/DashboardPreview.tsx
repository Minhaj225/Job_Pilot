import Image from "next/image";

export function DashboardPreview() {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto max-w-[1440px] px-6 pt-16 pb-8">
        <div className="mx-auto max-w-[960px]">
          {/* Browser frame */}
          <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-lg">
            {/* Browser chrome bar */}
            <div className="flex items-center gap-2 border-b border-border bg-surface-secondary px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="block h-3 w-3 rounded-full bg-error" />
                <span className="block h-3 w-3 rounded-full bg-warning" />
                <span className="block h-3 w-3 rounded-full bg-success" />
              </div>
              <div className="mx-auto flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1 text-xs text-text-muted">
                <svg
                  className="h-3 w-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                matchora.ai/dashboard
              </div>
            </div>

            {/* Screenshot */}
            <Image
              src="/images/dashboard_demo.png"
              alt="Matchora dashboard showing job stats, recent activity, and company research analytics"
              width={960}
              height={540}
              className="w-full"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
