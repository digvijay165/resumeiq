import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ArrowRight, FileCheck2, FileSearch, FolderOpen, Home, Menu, PenLine, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const NAV = [
  { to: "/", label: "Home", icon: Home, end: true },
  { to: "/analyze", label: "Check resume", icon: FileCheck2 },
  { to: "/builder", label: "Make resume", icon: PenLine },
  { to: "/dashboard", label: "My reports", icon: FolderOpen },
];

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="ResumeIQ home">
      <span className="logo-mark"><FileSearch size={19} strokeWidth={2.4} /></span>
      <span>Resume<span className="logo-iq">IQ</span></span>
    </Link>
  );
}

export default function Layout() {
  const location = useLocation();
  const [menu, setMenu] = useState({ open: false, path: location.pathname });
  // Close the mobile menu whenever the route changes.
  const open = menu.open && menu.path === location.pathname;

  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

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
            {NAV.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className="nav-link"><Icon size={20} /> {label}</NavLink>
            ))}
            <Link to="/analyze" className="btn btn-primary btn-lg">Check my resume <ArrowRight size={18} /></Link>
          </nav>
        )}
      </header>

      <main className="main">
        <Outlet />
      </main>

      <footer className="footer no-print">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Logo />
              <p>A free tool to make and check your resume. Your resume stays on your own phone or computer. We never upload it.</p>
            </div>
            <div>
              <h4>Tools</h4>
              <ul className="footer-links">
                <li><Link to="/analyze">Check my resume</Link></li>
                <li><Link to="/builder">Make a new resume</Link></li>
                <li><Link to="/dashboard">My saved reports</Link></li>
              </ul>
            </div>
            <div>
              <h4>Help</h4>
              <ul className="footer-links">
                <li><Link to="/method">How the score works</Link></li>
                <li><Link to="/analyze?sample=1">Try with a sample resume</Link></li>
                <li><Link to="/#faq">Common questions</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>Scores are a helpful guide, not a promise of a job.</span>
            <span>Photos from <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
