"use client";

import { Search, Sparkles, Loader2 } from "lucide-react";
import { useState, useTransition } from "react";
import { discoverJobs } from "@/app/actions/jobs";

export function SearchControls() {
  const [title, setTitle] = useState("Software Engineer");
  const [location, setLocation] = useState("Remote");
  const [isPending, startTransition] = useTransition();
  const [resultMsg, setResultMsg] = useState<string | null>(null);
  
  const handleSearch = () => {
    startTransition(async () => {
      try {
        const res = await discoverJobs(title, location);
        setResultMsg(`Found and saved ${res.count} jobs.`);
      } catch (err) {
        setResultMsg(`Error: ${err instanceof Error ? err.message : String(err)}`);
      }
    });
  };

  return (
    <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm mb-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-5 space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
            Job Title
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Software Engineer"
              className="w-full bg-surface border border-border rounded-md pl-9 pr-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
            />
          </div>
        </div>

        <div className="md:col-span-5 space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
            Location
          </label>
          <div className="relative">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Bangalore"
              className="w-full bg-surface border border-border rounded-md px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <button 
            onClick={handleSearch}
            disabled={isPending}
            className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-accent-foreground rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50"
          >
            {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            {isPending ? "Searching..." : "Find Jobs"}
          </button>
        </div>
      </div>

      {resultMsg && (
        <div className="mt-6 flex items-center gap-2 bg-success-lightest border border-success-light rounded-md p-4">
          <Sparkles className="h-5 w-5 text-success-darker" />
          <span className="text-sm font-medium text-success-darker">
            {resultMsg}
          </span>
        </div>
      )}
    </div>
  );
}
