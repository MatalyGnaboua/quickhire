import { useState, useMemo } from "react";
import JobCard from "../components/JobCard";
import jobs from "../data/jobs.json";
import "./Jobs.css";

const FILTERS = ["All", "Remote", "Full-Time"];

export default function Jobs({ searchQuery }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [localSearch, setLocalSearch] = useState(searchQuery || "");

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      const matchType =
        activeFilter === "All" || job.type === activeFilter;
      const q = localSearch.toLowerCase();
      const matchSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.tags.some((t) => t.toLowerCase().includes(q));
      return matchType && matchSearch;
    });
  }, [activeFilter, localSearch]);

  return (
    <main className="jobs-page page-enter">
      <div className="jobs-header">
        <div>
          <p className="eyebrow">Open Positions</p>
          <h1 className="jobs-heading">Browse all jobs</h1>
        </div>

        {/* inline search */}
        <div className="jobs-search-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search jobs…"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="jobs-search-input"
          />
          {localSearch && (
            <button className="clear-btn" onClick={() => setLocalSearch("")}>✕</button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <span className="filter-label">Filter by:</span>
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-btn ${activeFilter === f ? "filter-active" : ""}`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
            {f !== "All" && (
              <span className="filter-count">
                {jobs.filter((j) => j.type === f).length}
              </span>
            )}
          </button>
        ))}
        <span className="results-count">{filtered.length} job{filtered.length !== 1 ? "s" : ""} found</span>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="jobs-grid">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3>No jobs found</h3>
          <p>Try a different search term or remove the filter.</p>
          <button
            className="btn-ghost"
            onClick={() => {
              setLocalSearch("");
              setActiveFilter("All");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
}
