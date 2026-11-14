import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AlertTriangle, ArrowRight, Check, CheckCircle2, Download, Plus, Trash2, XCircle } from "lucide-react";
import ScoreRing, { scoreTone } from "../components/ScoreRing";
import { deleteReport, getProgress, getReport, setProgress } from "../lib/storage";
import { CATEGORY_ORDER, SKILL_BY_ID } from "../lib/skills";
import type { AtsStatus } from "../lib/analyze";

const skillName = (id: string) => SKILL_BY_ID.get(id)?.name ?? id;

const ATS_ICON: Record<AtsStatus, typeof CheckCircle2> = { pass: CheckCircle2, warn: AlertTriangle, fail: XCircle };

export default function Report() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const report = getReport(id);
  const [done, setDone] = useState<string[]>(() => getProgress(id));

  if (!report) {
    return (
      <div className="container page narrow center">
        <h1 className="page-title">Report not found</h1>
        <p className="page-sub">It may have been deleted, or it was created in a different browser.</p>
        <Link to="/analyze" className="btn btn-primary">Analyze a resume</Link>
      </div>
    );
  }

  const toggle = (itemKey: string) => {
    const next = done.includes(itemKey) ? done.filter((d) => d !== itemKey) : [...done, itemKey];
    setDone(next);
    setProgress(report.id, next);
  };
  const roadmapKeys = report.roadmap.flatMap((w) => w.items.map((i) => `${w.week}:${i.id}`));
  const progressPct = roadmapKeys.length ? Math.round((roadmapKeys.filter((k) => done.includes(k)).length / roadmapKeys.length) * 100) : 0;

  const byCategory = CATEGORY_ORDER.map((cat) => ({
    cat,
    skills: report.skills.filter((s) => SKILL_BY_ID.get(s)?.category === cat),
  })).filter((g) => g.skills.length);

  const date = new Date(report.createdAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

  function remove() {
    if (!confirm("Delete this report? This can't be undone.")) return;
    deleteReport(report!.id);
    navigate("/dashboard");
  }

  return (
    <div className="container page report">
      <div className="report-head">
        <div>
          <p className="eyebrow">Analysis report</p>
          <h1 className="page-title">{report.candidateName ?? report.fileName}</h1>
          <p className="muted">
            {report.fileName} · {report.match ? `Target: ${report.match.title}` : "General review"} · {date}
          </p>
        </div>
        <div className="report-actions no-print">
          <button className="btn btn-ghost" onClick={() => window.print()}><Download size={16} /> Save as PDF</button>
          <Link to="/analyze" className="btn btn-ghost"><Plus size={16} /> New analysis</Link>
          <button className="btn btn-ghost btn-danger" onClick={remove} aria-label="Delete report"><Trash2 size={16} /></button>
        </div>
      </div>

      <section className="overview">
        <div className="card overview-card">
          <ScoreRing score={report.total} label="/ 100" />
          <div><h3>Resume score</h3><p className="muted small">Weighted across six categories</p></div>
        </div>
        <div className="card overview-card">
          <ScoreRing score={report.ats.score} label="%" />
          <div><h3>ATS compatibility</h3><p className="muted small">{report.ats.checks.filter((c) => c.status === "pass").length} of {report.ats.checks.length} checks passed</p></div>
        </div>
        <div className="card overview-card">
          {report.match ? (
            <>
              <ScoreRing score={report.match.score} label="% match" />
              <div><h3>Job match</h3><p className="muted small">{report.match.matched.length} of {report.match.required.length} required skills</p></div>
            </>
          ) : (
            <>
              <ScoreRing score={report.skills.length} label="skills" />
              <div><h3>Skills found</h3><p className="muted small">Choose a role for job matching</p></div>
            </>
          )}
        </div>
      </section>

      <div className="report-grid">
        <section className="card block">
          <h2 className="block-title">Score breakdown</h2>
          <div className="breakdown">
            {report.categories.map((c) => (
              <details key={c.key} className="cat">
                <summary>
                  <div className="cat-row">
                    <span className="cat-label">{c.label}</span>
                    <span className="cat-pts">{Math.round((c.score / 100) * c.weight)} / {c.weight}</span>
                  </div>
                  <div className="bar"><span className={`bar-fill tone-${scoreTone(c.score)}`} style={{ width: `${c.score}%` }} /></div>
                </summary>
                <ul className="checks">
                  {c.checks.map((ch) => (
                    <li key={ch.label} className={ch.passed ? "ok" : "no"}>
                      {ch.passed ? <Check size={15} /> : <XCircle size={15} />}
                      <span>{ch.label}</span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <p className="muted small">Tap a category to see which checks passed.</p>
        </section>

        <section className="card block">
          <h2 className="block-title">ATS compatibility checks</h2>
          <ul className="ats-list">
            {report.ats.checks.map((c) => {
              const Icon = ATS_ICON[c.status];
              return (
                <li key={c.label} className={`ats-${c.status}`}>
                  <Icon size={18} />
                  <div><strong>{c.label}</strong><p className="muted small">{c.detail}</p></div>
                </li>
              );
            })}
          </ul>
          <p className="muted small">An estimate based on common parser behaviour, not a guarantee for any specific employer's system.</p>
        </section>
      </div>

      {report.match && (
        <section className="card block">
          <h2 className="block-title">Job match: {report.match.title}</h2>
          <div className="match-cols">
            <div>
              <h3 className="sub-title">Found in your resume ({report.match.matched.length})</h3>
              <div className="chip-row">
                {report.match.matched.length ? report.match.matched.map((s) => <span key={s} className="chip chip-good"><Check size={13} /> {skillName(s)}</span>) : <span className="muted small">None yet</span>}
              </div>
            </div>
            <div>
              <h3 className="sub-title">Missing ({report.match.missing.length})</h3>
              <div className="chip-row">
                {report.match.missing.length ? report.match.missing.map((s) => <span key={s} className="chip chip-miss">{skillName(s)}</span>) : <span className="muted small">You cover every required skill.</span>}
              </div>
            </div>
            {report.match.bonusMissing.length > 0 && (
              <div>
                <h3 className="sub-title">Nice to have</h3>
                <div className="chip-row">
                  {report.match.bonusMissing.map((s) => <span key={s} className="chip">{skillName(s)}</span>)}
                </div>
              </div>
            )}
          </div>
          <p className="formula">Match = {report.match.matched.length} matched ÷ {report.match.required.length} required × 100 = <strong>{report.match.score}%</strong></p>
        </section>
      )}

      <section className="card block">
        <h2 className="block-title">Skills detected ({report.skills.length})</h2>
        {byCategory.length ? (
          <div className="skill-groups">
            {byCategory.map((g) => (
              <div key={g.cat} className="skill-group">
                <h3 className="sub-title">{g.cat}</h3>
                <div className="chip-row">{g.skills.map((s) => <span key={s} className="chip">{skillName(s)}</span>)}</div>
              </div>
            ))}
          </div>
        ) : (
          <p className="muted">No recognisable skills were found. Add a Skills section listing the tools and languages you use.</p>
        )}
      </section>

      <div className="report-grid">
        <section className="card block">
          <h2 className="block-title">Improvement suggestions</h2>
          {report.suggestions.length ? (
            <ul className="tips">
              {report.suggestions.map((s) => (
                <li key={s.title}>
                  <span className={`prio prio-${s.priority}`}>{s.priority}</span>
                  <div><strong>{s.title}</strong><p className="muted small">{s.detail}</p></div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">No major issues found. Nice work.</p>
          )}
        </section>

        <section className="card block">
          <h2 className="block-title">Stronger bullet points</h2>
          {report.rewrites.length ? (
            <ul className="rewrites">
              {report.rewrites.map((r) => (
                <li key={r.original}>
                  <p className="rw-before"><span>Before</span>{r.original}</p>
                  <p className="rw-after"><span>Try</span>{r.suggestion}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">We didn't spot weak phrases like "worked on" or "responsible for". Make sure each bullet ends with a result.</p>
          )}
          <p className="muted small">Fill the [brackets] with real details only. Never add experience you don't have.</p>
        </section>
      </div>

      <section className="card block">
        <div className="roadmap-head">
          <h2 className="block-title">Career roadmap</h2>
          {report.roadmap.length > 0 && (
            <div className="progress">
              <div className="bar"><span className="bar-fill tone-good" style={{ width: `${progressPct}%` }} /></div>
              <span className="small">{progressPct}% done</span>
            </div>
          )}
        </div>
        {report.roadmap.length ? (
          <ol className="timeline">
            {report.roadmap.map((w) => (
              <li key={w.week}>
                <span className="tl-week">{w.week}</span>
                <h3>{w.title}</h3>
                {w.items.map((item) => {
                  const key = `${w.week}:${item.id}`;
                  return (
                    <label key={key} className={`todo ${done.includes(key) ? "done" : ""}`}>
                      <input type="checkbox" checked={done.includes(key)} onChange={() => toggle(key)} />
                      <span><strong>{item.label}</strong> — {item.detail}</span>
                    </label>
                  );
                })}
              </li>
            ))}
          </ol>
        ) : (
          <div className="empty-inline">
            <p className="muted">Run the analysis against a target role to get a personalised learning plan.</p>
            <Link to="/analyze" className="btn btn-ghost btn-sm no-print">Choose a role <ArrowRight size={15} /></Link>
          </div>
        )}
      </section>

      <p className="disclaimer">
        This report is an explainable estimate based on defined checks. It is not an official ATS score and does not predict hiring outcomes.
      </p>
    </div>
  );
}
