"use client";

import { useState } from "react";
import { Building2, Search, Loader2, ExternalLink, Lightbulb, Shield, MessageCircleQuestion, BookOpen, Globe, Cpu, Heart, Target } from "lucide-react";
import type { CompanyResearch as CompanyResearchType } from "@/types";

type Props = {
  jobId: string;
  companyName: string;
  initialResearch: CompanyResearchType | null;
};

export function CompanyResearch({ jobId, companyName, initialResearch }: Props) {
  const [research, setResearch] = useState<CompanyResearchType | null>(initialResearch);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleResearch() {
    if (isLoading) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/agent/research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId }),
      });

      const data = await response.json();

      if (!data.success) {
        setError(data.error || "Research failed. Please try again.");
        return;
      }

      setResearch(data.dossier);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-row items-center justify-between">
        <div className="flex flex-row items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-light">
            <Building2 className="h-4 w-4 text-accent" />
          </div>
          <h2 className="text-base font-semibold text-text-primary">
            Company Research
          </h2>
        </div>
        {!research && (
          <button
            type="button"
            onClick={handleResearch}
            disabled={isLoading}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:bg-accent-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Researching…
              </>
            ) : (
              <>
                <Search className="h-4 w-4" />
                Research Company
              </>
            )}
          </button>
        )}
      </div>

      {/* Error State */}
      {error && (
        <div className="rounded-md bg-error/10 border border-error/20 px-4 py-3">
          <p className="text-sm text-error">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {isLoading && !research && (
        <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-border rounded-xl bg-surface-secondary/50">
          <Loader2 className="h-8 w-8 text-accent animate-spin mb-4" />
          <h3 className="text-base font-semibold text-text-primary mb-2">
            Researching {companyName || "the company"}…
          </h3>
          <p className="text-sm text-text-secondary max-w-sm mx-auto leading-relaxed">
            Browsing their public pages and building a personalized briefing. This usually takes 20–40 seconds.
          </p>
        </div>
      )}

      {/* Empty State */}
      {!research && !isLoading && (
        <div className="flex flex-col items-center justify-center py-12 text-center border border-dashed border-border rounded-xl bg-surface-secondary/50">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface border border-border shadow-sm mb-4">
            <Building2 className="h-6 w-6 text-text-muted" />
          </div>
          <h3 className="text-base font-semibold text-text-primary mb-2">No research yet</h3>
          <p className="text-sm text-text-secondary max-w-sm mx-auto leading-relaxed">
            Click &quot;Research Company&quot; to let the AI browse {companyName || "the company"}&apos;s public pages and build a dossier.
          </p>
        </div>
      )}

      {/* Populated State — Full Dossier */}
      {research && (
        <div className="flex flex-col gap-6">
          {/* Company Overview */}
          {research.companyOverview && (
            <DossierSection icon={<Globe className="h-4 w-4" />} title="Company Overview">
              <p className="text-sm text-text-secondary leading-relaxed">{research.companyOverview}</p>
            </DossierSection>
          )}

          {/* Tech Stack */}
          {research.techStack && research.techStack.length > 0 && (
            <DossierSection icon={<Cpu className="h-4 w-4" />} title="Tech Stack">
              <div className="flex flex-wrap gap-2">
                {research.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-full bg-info-lightest px-3 py-1.5 text-xs font-medium text-info-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </DossierSection>
          )}

          {/* Culture */}
          {research.culture && research.culture.length > 0 && (
            <DossierSection icon={<Heart className="h-4 w-4" />} title="Culture & Values">
              <ul className="flex flex-col gap-2">
                {research.culture.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text-secondary leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </DossierSection>
          )}

          {/* Why This Role */}
          {research.whyThisRole && (
            <DossierSection icon={<Target className="h-4 w-4" />} title="Why This Role">
              <p className="text-sm text-text-secondary leading-relaxed">{research.whyThisRole}</p>
            </DossierSection>
          )}

          {/* Your Edge */}
          {research.yourEdge && research.yourEdge.length > 0 && (
            <DossierSection icon={<Lightbulb className="h-4 w-4" />} title="Your Edge">
              <ul className="flex flex-col gap-2">
                {research.yourEdge.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text-secondary leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-success shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </DossierSection>
          )}

          {/* Gaps to Address */}
          {research.gapsToAddress && research.gapsToAddress.length > 0 && (
            <DossierSection icon={<Shield className="h-4 w-4" />} title="Gaps to Address">
              <ul className="flex flex-col gap-2">
                {research.gapsToAddress.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text-secondary leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-warning shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </DossierSection>
          )}

          {/* Smart Questions */}
          {research.smartQuestions && research.smartQuestions.length > 0 && (
            <DossierSection icon={<MessageCircleQuestion className="h-4 w-4" />} title="Smart Questions">
              <ol className="flex flex-col gap-2 list-decimal list-inside">
                {research.smartQuestions.map((item) => (
                  <li key={item} className="text-sm text-text-secondary leading-relaxed">
                    {item}
                  </li>
                ))}
              </ol>
            </DossierSection>
          )}

          {/* Interview Prep */}
          {research.interviewPrep && research.interviewPrep.length > 0 && (
            <DossierSection icon={<BookOpen className="h-4 w-4" />} title="Interview Prep">
              <ul className="flex flex-col gap-2">
                {research.interviewPrep.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text-secondary leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-info shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </DossierSection>
          )}

          {/* Sources */}
          {research.sources && research.sources.length > 0 && (
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-text-muted mb-2 font-medium">Sources</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {research.sources.map((source) => (
                  <a
                    key={source}
                    href={source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-text-muted hover:text-accent transition-colors"
                  >
                    <ExternalLink className="h-3 w-3" />
                    {(() => {
                      try {
                        return new URL(source).hostname;
                      } catch {
                        return source;
                      }
                    })()}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function DossierSection({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className="text-accent">{icon}</span>
        <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
      </div>
      {children}
    </div>
  );
}
