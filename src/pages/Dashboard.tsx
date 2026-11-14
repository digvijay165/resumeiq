import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, FileText, Trash2 } from "lucide-react";
import { clearReports, listReports } from "../lib/storage";
import { scoreTone } from "../components/ScoreRing";

export default function Dashboard() {
  const [reports, setReports] = useState(listReports);

  if (!reports.length) {
    return (
      <div className="container page narrow center">
        <h1 className="page-title">Your dashboard</h1>
        <div className="card empty">
          <span className="drop-icon"><FileText size={30} /></span>
          <h2>No analyses yet</h2>
          <p className="muted">Reports you create are saved in this browser so you can track how your resume improves.</p>
          <Link to="/analyze" className="btn btn-primary">Analyze your first resume <ArrowRight size={16} /></Link>
        </div>
      </div>
    );
  }

  const avg = Math.round(reports.reduce((s, r) => s + r.total, 0) / reports.length);
  const best = Math.max(...reports.map((r) => r.total));
  const matches = reports.filter((r) => r.match);
  const bestMatch = matches.length ? Math.max(...matches.map((r) => r.match!.score)) : null;
  const uniqueSkills = new Set(reports.flatMap((r) => r.skills)).size;

  const stats = [
    { label: "Resumes analyzed", value: reports.length },
    { label: "Average score", value: avg },
    { label: "Best score", value: best },
    { label: "Best job match", value: bestMatch === null ? "–" : `${bestMatch}%` },
    { label: "Unique skills found", value: uniqueSkills },
  ];

  function clearAll() {
    if (!confirm("Delete all saved reports from this browser? This can't be undone.")) return;
    clearReports();
    setReports([]);
  }

  return (
    <div className="container page">
      <div className="report-head">
        <div>
          <h1 className="page-title">Your dashboard</h1>
          <p className="page-sub">Saved locally in this browser.</p>
        </div>
        <div className="report-actions">
          <Link to="/analyze" className="btn btn-primary">New analysis</Link>
          <button className="btn btn-ghost btn-danger" onClick={clearAll}><Trash2 size={16} /> Clear all</button>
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
        <h2 className="block-title">Reports</h2>
        <ul className="report-list">
          {reports.map((r) => (
            <li key={r.id}>
              <Link to={`/report/${r.id}`} className="report-row">
                <span className={`score-pill tone-${scoreTone(r.total)}`}>{r.total}</span>
                <div className="report-row-main">
                  <strong>{r.candidateName ?? r.fileName}</strong>
                  <span className="muted small">
                    {r.match ? `${r.match.title} · ${r.match.score}% match` : "General review"} · {new Date(r.createdAt).toLocaleDateString()}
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
