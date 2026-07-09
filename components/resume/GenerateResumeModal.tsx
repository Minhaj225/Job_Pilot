"use client";

import { useState, useEffect } from "react";
import { X, Loader2, FileText, Sparkles, Download } from "lucide-react";
import { Profile } from "@/types";
import { ATSResumeTemplate } from "./ATSResumeTemplate";
import { PDFViewer, PDFDownloadLink } from "@react-pdf/renderer";

type Step = "options" | "optimizing" | "preview";

interface GenerateResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Partial<Profile>;
}

export function GenerateResumeModal({ isOpen, onClose, profile }: GenerateResumeModalProps) {
  const [step, setStep] = useState<Step>("options");
  const [activeProfile, setActiveProfile] = useState<Partial<Profile>>(profile);
  const [error, setError] = useState<string | null>(null);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep("options");
      setActiveProfile(profile);
      setError(null);
    }
  }, [isOpen, profile]);

  if (!isOpen) return null;

  const handleUseAsIs = () => {
    setActiveProfile(profile);
    setStep("preview");
  };

  const handleOptimize = async () => {
    setStep("optimizing");
    setError(null);
    try {
      const res = await fetch("/api/resume/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile }),
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to optimize profile");
      
      setActiveProfile({ 
        ...profile, 
        work_experience: data.profile.work_experience || profile.work_experience,
        projects: data.profile.projects || profile.projects
      });
      setStep("preview");
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
      setStep("options");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-surface border border-border rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-text-primary flex items-center gap-2">
            <FileText className="h-5 w-5 text-accent" />
            Generate Resume
          </h2>
          <button 
            onClick={onClose}
            className="text-text-muted hover:text-text-primary transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex-1 overflow-y-auto bg-surface-secondary/30">
          
          {step === "options" && (
            <div className="max-w-md mx-auto text-center py-12 space-y-6">
              <div>
                <h3 className="text-lg font-medium text-text-primary mb-2">
                  Optimize your resume for ATS?
                </h3>
                <p className="text-sm text-text-secondary">
                  We can use AI to rewrite your bullet points with strong action verbs and industry-standard metrics to help you pass Applicant Tracking Systems.
                </p>
              </div>

              {error && (
                <div className="p-3 text-sm text-error bg-error/10 border border-error/20 rounded-lg">
                  {error}
                </div>
              )}

              <div className="grid gap-3">
                <button
                  onClick={handleOptimize}
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-accent py-3 px-4 text-sm font-medium text-accent-foreground hover:bg-accent-dark transition-colors"
                >
                  <Sparkles className="h-4 w-4" />
                  Yes, Optimize with AI
                </button>
                <button
                  onClick={handleUseAsIs}
                  className="w-full flex items-center justify-center gap-2 rounded-lg border border-border bg-surface py-3 px-4 text-sm font-medium text-text-primary hover:bg-surface-secondary transition-colors"
                >
                  No, use as is
                </button>
              </div>
            </div>
          )}

          {step === "optimizing" && (
            <div className="max-w-md mx-auto text-center py-20 space-y-4">
              <Loader2 className="h-10 w-10 text-accent animate-spin mx-auto" />
              <h3 className="text-lg font-medium text-text-primary">
                Optimizing your resume...
              </h3>
              <p className="text-sm text-text-secondary">
                Analyzing your experience and rewriting bullet points for maximum impact. This usually takes 10-15 seconds.
              </p>
            </div>
          )}

          {step === "preview" && (
            <div className="h-[60vh] w-full border border-border rounded-lg overflow-hidden bg-white">
              <PDFViewer width="100%" height="100%" className="border-none">
                <ATSResumeTemplate profile={activeProfile} />
              </PDFViewer>
            </div>
          )}

        </div>

        {/* Footer (only in preview step) */}
        {step === "preview" && (
          <div className="p-4 border-t border-border flex justify-end gap-3 bg-surface">
            <button
              onClick={() => setStep("options")}
              className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
            >
              Back
            </button>
            <PDFDownloadLink
              document={<ATSResumeTemplate profile={activeProfile} />}
              fileName={`${activeProfile.full_name?.replace(/\s+/g, '_') || 'resume'}_resume.pdf`}
              className="flex items-center gap-2 rounded-lg bg-accent px-6 py-2 text-sm font-medium text-accent-foreground hover:bg-accent-dark transition-colors"
            >
              {({ loading }) => (
                <>
                  <Download className="h-4 w-4" />
                  {loading ? "Preparing PDF..." : "Download PDF"}
                </>
              )}
            </PDFDownloadLink>
          </div>
        )}
        
      </div>
    </div>
  );
}
