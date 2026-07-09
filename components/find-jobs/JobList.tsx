"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, ChevronDown, Building2 } from "lucide-react";

type FilterOption = "All Matches" | "High Match" | "Low Match";
type SortOption = "Match Score" | "Newest" | "Oldest";

function getMatchColor(score: number) {
  if (score >= 90) return "bg-success";
  if (score >= 80) return "bg-info-medium";
  return "bg-warning";
}

function formatDate(isoString: string) {
  const date = new Date(isoString);
  const now = new Date();
  const diffHours = Math.abs(now.getTime() - date.getTime()) / 36e5;
  if (diffHours < 24) return "Today";
  if (diffHours < 48) return "Yesterday";
  return date.toLocaleDateString();
}

export function JobList({ initialJobs }: { initialJobs: { id?: string; company: string; title: string; match_score: number; salary: string | null; found_at: string; }[] }) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOption, setFilterOption] = useState<FilterOption>("All Matches");
  const [sortOption, setSortOption] = useState<SortOption>("Match Score");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const filteredAndSortedJobs = useMemo(() => {
    let result = [...(initialJobs || [])];

    // Filter by text search
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        (job) =>
          job.company.toLowerCase().includes(q) ||
          job.title.toLowerCase().includes(q)
      );
    }

    // Filter by match score
    if (filterOption === "High Match") {
      result = result.filter((job) => job.match_score >= 70);
    } else if (filterOption === "Low Match") {
      result = result.filter((job) => job.match_score < 70);
    }

    // Sort
    result.sort((a, b) => {
      if (sortOption === "Match Score") {
        return b.match_score - a.match_score;
      }
      if (sortOption === "Newest") {
        return new Date(b.found_at).getTime() - new Date(a.found_at).getTime();
      }
      if (sortOption === "Oldest") {
        return new Date(a.found_at).getTime() - new Date(b.found_at).getTime();
      }
      return 0;
    });

    return result;
  }, [initialJobs, searchTerm, filterOption, sortOption]);

  const totalPages = Math.ceil(filteredAndSortedJobs.length / itemsPerPage) || 1;
  
  // Ensure current page is valid when filtering changes the total pages
  const validCurrentPage = Math.min(currentPage, totalPages);
  
  const paginatedJobs = useMemo(() => {
    const start = (validCurrentPage - 1) * itemsPerPage;
    return filteredAndSortedJobs.slice(start, start + itemsPerPage);
  }, [filteredAndSortedJobs, validCurrentPage, itemsPerPage]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilterOption(e.target.value as FilterOption);
    setCurrentPage(1);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortOption(e.target.value as SortOption);
    setCurrentPage(1);
  };

  if (!initialJobs || initialJobs.length === 0) {
    return (
      <div className="bg-surface rounded-2xl border border-border shadow-sm p-12 text-center">
        <h3 className="text-lg font-semibold text-text-primary mb-2">No jobs found yet</h3>
        <p className="text-text-secondary">Try searching for a job title and location above to get started.</p>
      </div>
    );
  }

  const startItemIndex = (validCurrentPage - 1) * itemsPerPage + 1;
  const endItemIndex = Math.min(validCurrentPage * itemsPerPage, filteredAndSortedJobs.length);

  return (
    <div className="bg-surface rounded-2xl border border-border shadow-sm overflow-hidden">
      {/* Filter Bar */}
      <div className="p-4 flex flex-col sm:flex-row items-center gap-4 border-b border-border">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
          <input
            type="text"
            placeholder="Filter by company or role..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full bg-surface border border-border rounded-md pl-9 pr-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-auto">
            <select
              value={filterOption}
              onChange={handleFilterChange}
              className="appearance-none w-full sm:w-auto bg-surface border border-border pl-4 pr-10 py-2 rounded-md text-sm text-text-primary hover:bg-surface-secondary transition-colors focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent cursor-pointer"
            >
              <option value="All Matches">All Matches</option>
              <option value="High Match">High Match (&ge; 70%)</option>
              <option value="Low Match">Low Match (&lt; 70%)</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted pointer-events-none" />
          </div>
          <div className="relative w-full sm:w-auto">
            <select
              value={sortOption}
              onChange={handleSortChange}
              className="appearance-none w-full sm:w-auto bg-surface border border-border pl-4 pr-10 py-2 rounded-md text-sm text-text-primary hover:bg-surface-secondary transition-colors focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent cursor-pointer"
            >
              <option value="Match Score">Match Score</option>
              <option value="Newest">Newest</option>
              <option value="Oldest">Oldest</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary w-1/4">
                Company
              </th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary w-1/4">
                Role
              </th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary w-1/5">
                Match Score
              </th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary w-1/6">
                Salary Est.
              </th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                Date Found
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginatedJobs.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-text-secondary">
                  No jobs match your current filters.
                </td>
              </tr>
            ) : (
              paginatedJobs.map((job) => (
                <tr 
                  key={job.id} 
                  onClick={() => router.push(`/find-jobs/${job.id}`)}
                  className="hover:bg-surface-secondary/50 transition-colors cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-md border border-border bg-surface shadow-sm shrink-0">
                        <Building2 className="h-5 w-5 text-text-muted" />
                      </div>
                      <span className="font-semibold text-sm text-text-primary line-clamp-2">
                        {job.company}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-primary">
                    <span className="line-clamp-2">{job.title}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-border-light rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${getMatchColor(
                            job.match_score
                          )}`}
                          style={{ width: `${job.match_score}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold text-text-primary w-8 text-right">
                        {job.match_score}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">
                    {job.salary 
                      ? job.salary.includes('$') 
                        ? job.salary.replace(/\$(\d+)k/g, (_, p1) => `₹${+(parseInt(p1) / 100).toFixed(1)}L`)
                        : job.salary 
                      : "Not provided"}
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">
                    {formatDate(job.found_at)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {filteredAndSortedJobs.length > 0 && (
        <div className="p-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-sm text-text-secondary">
            Showing <span className="font-semibold text-text-primary">{startItemIndex}</span> to{" "}
            <span className="font-semibold text-text-primary">{endItemIndex}</span> of{" "}
            <span className="font-semibold text-text-primary">{filteredAndSortedJobs.length}</span> results
          </span>
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={validCurrentPage === 1}
              className="px-3 py-1 text-sm text-text-primary bg-surface border border-border rounded-md hover:bg-surface-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button className="px-3 py-1 text-sm font-semibold text-accent bg-accent-light rounded-md">
              {validCurrentPage}
            </button>
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={validCurrentPage === totalPages}
              className="px-3 py-1 text-sm text-text-primary bg-surface border border-border rounded-md hover:bg-surface-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

