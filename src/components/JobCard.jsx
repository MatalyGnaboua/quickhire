import { Link } from "react-router-dom";
import "./JobCard.css";

export default function JobCard({ job }) {
  return (
    <Link to={`/jobs/${job.id}`} className="job-card">
      <div className="job-card-header">
        <div className="company-logo">{job.logo}</div>
        <div className="job-card-meta">
          <span className="company-name">{job.company}</span>
          <span className="posted-date">{job.posted}</span>
        </div>
        <span className={`badge badge-${job.type === "Remote" ? "remote" : "fulltime"}`}>
          {job.type}
        </span>
      </div>

      <h3 className="job-title">{job.title}</h3>

      <div className="job-tags">
        {job.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>

      <div className="job-card-footer">
        <span className="job-salary">{job.salary}</span>
        <span className="job-location">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {job.location}
        </span>
      </div>
    </Link>
  );
}
