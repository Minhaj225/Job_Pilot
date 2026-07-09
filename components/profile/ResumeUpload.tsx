"use client";

import { useState, useTransition, useRef } from "react";
import dynamic from "next/dynamic";
import { UploadCloud, FileText, Loader2, CheckCircle, Wand2 } from "lucide-react";
import { uploadResume } from "@/actions/profile";
import { Profile } from "@/types";
import { useProfileContext } from "./ProfileContext";

const GenerateResumeModal = dynamic(
  () => import("../resume/GenerateResumeModal").then((mod) => mod.GenerateResumeModal),
  { ssr: false }
);

export function ResumeUpload({
  initialResumeUrl,
  profile,
}: {
  initialResumeUrl?: string | null;
  profile: Partial<Profile>;
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [uploadStatus, setUploadStatus] = useState<"idle" | "success" | "error">("idle");
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractError, setExtractError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { setExtractedData } = useProfileContext();

  // Use state to hold the optimistic URL if newly uploaded
  const [currentUrl, setCurrentUrl] = useState<string | null>(initialResumeUrl || null);

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave() {
    setIsDragging(false);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  }

  function handleFile(file: File) {
    if (file.type !== "application/pdf") {
      setUploadStatus("error");
      return;
    }
    setUploadStatus("idle");
    setExtractError(null);
    const formData = new FormData();
    formData.append("resume", file);

    startTransition(async () => {
      const res = await uploadResume(formData);
      if (res?.error) {
        setUploadStatus("error");
      } else {
        setUploadStatus("success");
        if (res.url) {
          setCurrentUrl(res.url);
        }
      }
    });
  }

  async function handleExtract() {
    if (isExtracting) return;
    setIsExtracting(true);
    setExtractError(null);

    try {
      const res = await fetch("/api/resume/extract", {
        method: "POST",
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Failed to extract data");
      }

      const data = await res.json();
      setExtractedData(data.profile);
    } catch (err: any) {
      console.error("Extraction error:", err);
      setExtractError(err.message || "An error occurred during extraction");
    } finally {
      setIsExtracting(false);
    }
  }

  const hasResume = currentUrl || uploadStatus === "success";

  return (
    <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-text-primary">Resume</h2>
      <p className="text-sm text-text-secondary mt-1">
        Upload an existing resume to auto-fill the profile, or generate a new
        tailored one from your details below.
      </p>

      {/* Upload Zone */}
      <div
        className={`mt-4 flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-10 transition-colors ${
          isDragging
            ? "border-accent bg-accent-muted"
            : "border-border bg-surface-secondary"
        } ${isPending ? "opacity-70 pointer-events-none" : "cursor-pointer"}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !isPending && fileInputRef.current?.click()}
      >
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="application/pdf"
          onChange={handleFileChange}
        />
        
        {isPending ? (
          <Loader2 className="h-10 w-10 text-accent animate-spin mb-3" />
        ) : hasResume ? (
          <CheckCircle className="h-10 w-10 text-success mb-3" />
        ) : (
          <UploadCloud className="h-10 w-10 text-text-muted mb-3" />
        )}

        <p className="text-sm font-medium text-text-primary text-center">
          {isPending
            ? "Uploading..."
            : uploadStatus === "success"
            ? "Resume uploaded successfully"
            : currentUrl
            ? "Resume currently on file. Click to replace."
            : "Click to upload or drag and drop"}
        </p>
        <p className="text-xs text-text-muted mt-1">
          PDF formatting only. Maximum file size 5MB.
        </p>
        {uploadStatus === "error" && (
          <p className="text-xs text-error mt-2 text-center">
            Upload failed. Please ensure the file is a PDF and try again.
          </p>
        )}
        {!isPending && !currentUrl && uploadStatus !== "success" && (
          <button
            type="button"
            className="mt-4 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text-primary hover:bg-surface-secondary transition-colors"
          >
            Select Resume
          </button>
        )}
        {hasResume && !isPending && (
          <a
            href="/api/resume/download"
            target="_blank"
            rel="noreferrer"
            onClick={(e) => { e.stopPropagation(); }}
            className="mt-4 text-sm font-medium text-accent hover:text-accent-dark transition-colors"
          >
            View current resume
          </a>
        )}
      </div>

      {hasResume && (
        <div className="mt-4 flex flex-col items-center">
          <button
            type="button"
            onClick={handleExtract}
            disabled={isExtracting}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-accent px-4 py-3 text-sm font-medium text-accent-foreground hover:bg-accent-dark transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isExtracting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Extracting Profile Data...
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4" />
                Extract from Resume
              </>
            )}
          </button>
          {extractError && (
            <p className="text-xs text-error mt-2 text-center">{extractError}</p>
          )}
        </div>
      )}

      {/* Generate Resume */}
      <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
        <p className="text-sm text-text-secondary">
          Need a fresh document based on the fields below?
        </p>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text-primary hover:bg-surface-secondary transition-colors"
        >
          <FileText className="h-4 w-4" />
          Generate Resume from Profile
        </button>
      </div>

      {isModalOpen && (
        <GenerateResumeModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          profile={profile}
        />
      )}
    </div>
  );
}
