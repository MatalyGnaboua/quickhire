import { useNavigate } from "react-router-dom";
import "./Home.css";

const stats = [
  { value: "120+", label: "Companies hiring" },
  { value: "6", label: "Job categories" },
  { value: "100%", label: "Free to apply" },
];

export default function Home({ searchQuery, setSearchQuery }) {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate("/jobs");
  };

  return (
    <main className="home page-enter">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">For Students &amp; Fresh Graduates</p>

          <h1 className="hero-heading">
            Find Your
            <span className="hero-accent"> Dream Job</span>
            <br />Today.
          </h1>

          <p className="hero-sub">
            Search thousands of entry-level roles, internships, and remote jobs.
            Three clicks. Zero hassle.
          </p>

          <form className="search-bar" onSubmit={handleSearch}>
            <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by job title, e.g. Designer…"
              className="search-input"
            />
            <button type="submit" className="search-btn">Search</button>
          </form>

          <div className="hero-actions">
            <button className="btn-primary" onClick={() => navigate("/jobs")}>
              Browse All Jobs →
            </button>
            <div className="popular-searches">
              <span className="popular-label">Popular:</span>
              {["Developer", "Designer", "Data Analyst"].map((term) => (
                <button
                  key={term}
                  className="popular-chip"
                  onClick={() => {
                    setSearchQuery(term);
                    navigate("/jobs");
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative blob */}
        <div className="hero-blob" aria-hidden="true" />
      </section>

      {/* Stats */}
      <section className="stats-row">
        {stats.map((s) => (
          <div key={s.label} className="stat-item">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* How it works */}
      <section className="how-section">
        <p className="eyebrow" style={{ textAlign: "center", marginBottom: "12px" }}>How it works</p>
        <h2 className="section-title">Get hired in 3 steps</h2>
        <div className="steps-grid">
          {[
            { num: "01", title: "Search", desc: "Type a job title or browse by category to find roles that match your skills." },
            { num: "02", title: "Explore", desc: "Read full job descriptions, requirements, and salary details — no surprises." },
            { num: "03", title: "Apply", desc: "Hit Apply Now and get confirmation instantly. It really is that simple." },
          ].map((step) => (
            <div key={step.num} className="step-card">
              <span className="step-num">{step.num}</span>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
