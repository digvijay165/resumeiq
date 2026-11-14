import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowRight, FileSearch, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const NAV = [
  { to: "/", label: "Home", end: true },
  { to: "/analyze", label: "Analyze" },
  { to: "/builder", label: "Resume Builder" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/method", label: "Scoring" },
];

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="ResumeIQ home">
      <span className="logo-mark"><FileSearch size={18} strokeWidth={2.4} /></span>
      Resume<span className="logo-iq">IQ</span>
    </Link>
  );
}

export default function Layout() {
  const location = useLocation();
  const [menu, setMenu] = useState({ open: false, path: location.pathname });
  // Close the mobile menu whenever the route changes.
  const open = menu.open && menu.path === location.pathname;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <Logo />
          <nav className="nav-desktop" aria-label="Main">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className="nav-link">{n.label}</NavLink>
            ))}
          </nav>
          <div className="topbar-actions">
            <ThemeToggle />
            <Link to="/analyze" className="btn btn-primary btn-sm nav-cta">Check my resume <ArrowRight size={16} /></Link>
            <button
              className="icon-btn nav-toggle"
              onClick={() => setMenu({ open: !open, path: location.pathname })}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="nav-mobile" aria-label="Mobile">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className="nav-link">{n.label}</NavLink>
            ))}
            <Link to="/analyze" className="btn btn-primary">Check my resume <ArrowRight size={16} /></Link>
          </nav>
        )}
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer no-print">
        <div className="container footer-inner">
          <Logo />
          <p>Your resume is analyzed in your browser and never uploaded. Scores are an explainable estimate, not a hiring prediction.</p>
        </div>
      </footer>
    </div>
  );
}
