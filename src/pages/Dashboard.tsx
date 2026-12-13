import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, PenLine, Trash2 } from "lucide-react";
import { clearReports, listReports } from "../lib/storage";
import { scoreTone } from "../lib/score";
import { IMAGES } from "../lib/images";

export default function Dashboard() {
  const [reports, setReports] = useState(listReports);

  if (!reports.length) {
    return (
      <div className="container page narrow">
        <p className="eyebrow">My reports</p>
        <h1 className="page-title">My reports</h1>
        <p className="page-sub">Every time you check a resume, the result is saved here on your device.</p>
        <div className="card empty">
          <div className="empty-img"><img src={IMAGES.success.src} alt={IMAGES.success.alt} loading="lazy" /></div>
          <div className="empty-body">
            <h2>No reports yet</h2>
            <p className="muted">Check your resume once, and you'll be able to come back here to see how it improves over time.</p>
            <div className="actions">
              <Link to="/analyze" className="btn btn-primary">Check my resume <ArrowRight size={16} /></Link>
              <Link to="/builder" className="btn btn-ghost"><PenLine size={16} /> Make a new resume</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const avg = Math.round(reports.reduce((s, r) => s + r.total, 0) / reports.length);
  const best = Math.max(...reports.map((r) => r.total));
  const matches = reports.filter((r) => r.match);
  const bestMatch = matches.length ? Math.max(...matches.map((r) => r.match!.score)) : null;

  const stats = [
    { label: "Resumes checked", value: reports.length },
    { label: "Best score", value: best },
    { label: "Average score", value: avg },
    { label: "Best job match", value: bestMatch === null ? "–" : `${bestMatch}%` },
  ];

  function clearAll() {
    if (!confirm("Delete all saved reports from this device? This can't be undone.")) return;
    clearReports();
    setReports([]);
  }

  return (
    <div className="container page">
      <div className="report-head">
        <div>
          <p className="eyebrow">My reports</p>
          <h1 className="page-title">My reports</h1>
          <p className="page-sub">Saved only on this device. Tap a report to open it.</p>
        </div>
        <div className="report-actions">
          <Link to="/analyze" className="btn btn-primary">Check a resume <ArrowRight size={16} /></Link>
          <button className="btn btn-ghost btn-danger" onClick={clearAll}><Trash2 size={16} /> Delete all</button>
        </div>
      </div>

      <div className="stat-grid">
        {stats.map((s) => (
          <div className="card stat" key={s.label}>
            <span className="muted small">{s.label}</span>
            <strong>{s.value}</strong>
          </div>
        ))}
      </div>

      <section className="card block">
        <h2 className="block-title">All reports</h2>
        <ul className="report-list">
          {reports.map((r) => (
            <li key={r.id}>
              <Link to={`/report/${r.id}`} className="report-row">
                <span className={`score-pill tone-${scoreTone(r.total)}`} aria-label={`Score ${r.total}`}>{r.total}</span>
                <div className="report-row-main">
                  <strong>{r.candidateName ?? r.fileName}</strong>
                  <span className="muted small">
                    {r.match ? `${r.match.title} · ${r.match.score}% match` : "General check"} · {new Date(r.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <ArrowRight size={18} className="muted" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
