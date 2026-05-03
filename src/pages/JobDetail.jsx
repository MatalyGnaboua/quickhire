import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import jobs from "../data/jobs.json";
import "./JobDetail.css";

export default function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [applied, setApplied] = useState(false);

  const job = jobs.find((j) => j.id === Number(id));

  if (!job) {
    return (
      <div className="not-found">
        <h2>Job not found.</h2>
        <Link to="/jobs" className="btn-primary">Back to Jobs</Link>
      </div>
    );
  }

  return (
    <main className="detail-page page-enter">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <button className="btn-ghost back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <span className="breadcrumb-sep">·</span>
        <span className="breadcrumb-current">{job.title}</span>
      </div>

      <div className="detail-layout">
        {/* Main content */}
        <div className="detail-main">
          <div className="detail-header">
            <div className="detail-logo">{job.logo}</div>
            <div className="detail-title-block">
              <p className="detail-company">{job.company}</p>
              <h1 className="detail-heading">{job.title}</h1>
            </div>
          </div>

          <div className="detail-badges">
            <span className={`badge badge-${job.type === "Remote" ? "remote" : "fulltime"}`}>
              {job.type}
            </span>
            <span className="detail-location">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {job.location}
            </span>
            <span className="detail-posted">{job.posted}</span>
          </div>

          <div className="detail-tags">
            {job.tags.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>

          <div className="divider" />

          <section className="detail-section">
            <h2 className="detail-section-title">About the Role</h2>
            <div className="detail-description">
              {job.description.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>

          <section className="detail-section">
            <h2 className="detail-section-title">Responsibilities</h2>
            <ul className="detail-list">
              {job.responsibilities.map((r, i) => (
                <li key={i}>
                  <span className="list-dot" />
                  {r}
                </li>
              ))}
            </ul>
          </section>

          <section className="detail-section">
            <h2 className="detail-section-title">Requirements</h2>
            <ul className="detail-list">
              {job.requirements.map((r, i) => (
                <li key={i}>
                  <span className="list-dot" />
                  {r}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="detail-sidebar">
          <div className="sidebar-card">
            <div className="sidebar-salary">
              <span className="sidebar-salary-label">Annual Salary</span>
              <span className="sidebar-salary-value">{job.salary}</span>
            </div>

            <div className="divider" />

            <div className="sidebar-info">
              <div className="sidebar-row">
                <span className="sidebar-key">Company</span>
                <span className="sidebar-val">{job.company}</span>
              </div>
              <div className="sidebar-row">
                <span className="sidebar-key">Job Type</span>
                <span className="sidebar-val">{job.type}</span>
              </div>
              <div className="sidebar-row">
                <span className="sidebar-key">Location</span>
                <span className="sidebar-val">{job.location}</span>
              </div>
              <div className="sidebar-row">
                <span className="sidebar-key">Posted</span>
                <span className="sidebar-val">{job.posted}</span>
              </div>
            </div>

            <div className="divider" />

            {applied ? (
              <div className="success-banner">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <div>
                  <p className="success-title">Application Sent!</p>
                  <p className="success-sub">Good luck — we're rooting for you 🎉</p>
                </div>
              </div>
            ) : (
              <button
                className="btn-primary apply-btn"
                onClick={() => setApplied(true)}
              >
                Apply Now
              </button>
            )}

            <button className="btn-ghost save-btn">
              ♡ Save Job
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
