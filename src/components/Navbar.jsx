import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="navbar">
      <Link to="/home" className="navbar-logo">
        <span className="logo-mark">Q</span>
        <span className="logo-text">QuickHire</span>
      </Link>

      <div className="navbar-links">
        <Link
          to="/home"
          className={`nav-link ${pathname === "/home" ? "active" : ""}`}
        >
          Home
        </Link>
        <Link
          to="/jobs"
          className={`nav-link ${pathname.startsWith("/jobs") ? "active" : ""}`}
        >
          Browse Jobs
        </Link>
      </div>

      <Link to="/jobs" className="btn-primary navbar-cta">
        Find a Job →
      </Link>
    </nav>
  );
}
