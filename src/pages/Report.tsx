import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AlertTriangle, ArrowRight, Check, CheckCircle2, ChevronDown, Download, Plus, Trash2, XCircle } from "lucide-react";
import ScoreRing from "../components/ScoreRing";
import { deleteReport, getProgress, getReport, setProgress } from "../lib/storage";
import { CATEGORY_ORDER, SKILL_BY_ID } from "../lib/skills";
import { scoreTone, scoreVerdict } from "../lib/score";
import type { AtsStatus } from "../lib/analyze";

const skillName = (id: string) => SKILL_BY_ID.get(id)?.name ?? id;

const ATS_ICON: Record<AtsStatus, typeof CheckCircle2> = { pass: CheckCircle2, warn: AlertTriangle, fail: XCircle };
const PRIORITY_LABEL: Record<string, string> = { high: "Important", medium: "Helpful", low: "Optional" };

export default function Report() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const report = getReport(id);
  const [done, setDone] = useState<string[]>(() => getProgress(id));

  // Open every collapsed section before printing, so the PDF has the full report.
  useEffect(() => {
    const openAll = () => document.querySelectorAll<HTMLDetailsElement>(".report details").forEach((d) => (d.open = true));
    window.addEventListener("beforeprint", openAll);
    return () => window.removeEventListener("beforeprint", openAll);
  }, []);

  if (!report) {
    return (
      <div className="container page narrow center">
        <h1 className="page-title">Report not found</h1>
        <p className="page-sub">It may have been deleted, or it was made on a different phone or browser.</p>
        <Link to="/analyze" className="btn btn-primary">Check a resume</Link>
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
  const verdict = scoreVerdict(report.total);
  const atsPassed = report.ats.checks.filter((c) => c.status === "pass").length;

  function remove() {
    if (!confirm("Delete this report? This can't be undone.")) return;
    deleteReport(report!.id);
    navigate("/dashboard");
  }

  return (
    <div className="container page report">
      <div className="report-head">
        <div>
          <p className="eyebrow">Your result</p>
          <h1 className="page-title">{report.candidateName ?? report.fileName}</h1>
          <p className="muted" style={{ marginTop: 8 }}>
            {report.match ? `Job: ${report.match.title}` : "General check"} · {date}
          </p>
        </div>
        <div className="report-actions no-print">
          <button className="btn btn-ghost" onClick={() => window.print()}><Download size={16} /> Save as PDF</button>
          <Link to="/analyze" className="btn btn-ghost"><Plus size={16} /> Check again</Link>
          <button className="btn btn-ghost btn-danger" onClick={remove} aria-label="Delete report" title="Delete report"><Trash2 size={16} /></button>
        </div>
      </div>

      <section className={`card verdict tone-${scoreTone(report.total)}`}>
        <ScoreRing score={report.total} size={132} label="out of 100" />
        <div>
          <h2>{verdict.title}</h2>
          <p>{verdict.text}</p>
        </div>
      </section>

      <section className="overview">
        <div className="card overview-card">
          <ScoreRing score={report.ats.score} size={92} label="%" />
          <div>
            <h3>Easy for computers to read</h3>
            <p className="muted small">{atsPassed} of {report.ats.checks.length} checks passed</p>
            <p className="what">Many companies use software (called ATS) to read resumes first.</p>
          </div>
        </div>
        <div className="card overview-card">
          {report.match ? (
            <>
              <ScoreRing score={report.match.score} size={92} label="% match" />
              <div>
                <h3>Match with the job</h3>
                <p className="muted small">You have {report.match.matched.length} of {report.match.required.length} skills this job needs</p>
                <p className="what">Learn the missing skills to raise this number.</p>
              </div>
            </>
          ) : (
            <>
              <ScoreRing score={report.skills.length} size={92} label="skills" />
              <div>
                <h3>Skills found</h3>
                <p className="muted small">Pick a job to see which skills are missing</p>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="card block">
        <h2 className="block-title">What to fix first</h2>
        {report.suggestions.length ? (
          <ul className="tips tips-wide">
            {report.suggestions.map((s) => (
              <li key={s.title}>
                <span className={`prio prio-${s.priority}`}>{PRIORITY_LABEL[s.priority] ?? s.priority}</span>
                <div><strong>{s.title}</strong><p className="muted small">{s.detail}</p></div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">We didn't find any big problems. Well done!</p>
        )}
      </section>

      {report.match && (
        <section className="card block">
          <h2 className="block-title">Skills for {report.match.title}</h2>
          <div className="match-cols">
            <div>
              <h3 className="sub-title">You have ({report.match.matched.length})</h3>
              <div className="chip-row">
                {report.match.matched.length ? report.match.matched.map((s) => <span key={s} className="chip chip-good"><Check size={13} /> {skillName(s)}</span>) : <span className="muted small">None yet</span>}
              </div>
            </div>
            <div>
              <h3 className="sub-title">Missing ({report.match.missing.length})</h3>
              <div className="chip-row">
                {report.match.missing.length ? report.match.missing.map((s) => <span key={s} className="chip chip-miss">{skillName(s)}</span>) : <span className="muted small">You have every skill this job needs.</span>}
              </div>
            </div>
            {report.match.bonusMissing.length > 0 && (
              <div>
                <h3 className="sub-title">Good to have</h3>
                <div className="chip-row">
                  {report.match.bonusMissing.map((s) => <span key={s} className="chip">{skillName(s)}</span>)}
                </div>
              </div>
            )}
          </div>
          <p className="formula">Match = {report.match.matched.length} skills you have ÷ {report.match.required.length} skills needed = <strong>{report.match.score}%</strong></p>
        </section>
      )}

      <section className="card block">
        <h2 className="block-title">Write stronger points</h2>
        {report.rewrites.length ? (
          <ul className="rewrites">
            {report.rewrites.map((r) => (
              <li key={r.original}>
                <p className="rw-before"><span>Now</span>{r.original}</p>
                <p className="rw-after"><span>Better</span>{r.suggestion}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">Your points look strong. Make sure each one ends with a result, like "saved 2 hours a week".</p>
        )}
        <p className="muted small">Fill the [brackets] with your real details. Never add things you haven't done.</p>
      </section>

      <section className="card block">
        <div className="roadmap-head">
          <h2 className="block-title">Your learning plan</h2>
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
            <p className="muted">Pick a job when you check your resume to get a learning plan made for you.</p>
            <Link to="/analyze" className="btn btn-ghost btn-sm no-print">Pick a job <ArrowRight size={15} /></Link>
          </div>
        )}
      </section>

      <details className="more-details">
        <summary>See full details <ChevronDown size={18} /></summary>

        <div className="report-grid">
          <section className="card block">
            <h2 className="block-title">How your score was made</h2>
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
            <p className="muted small">Tap a line to see what was checked.</p>
          </section>

          <section className="card block">
            <h2 className="block-title">Computer reading checks</h2>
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
          </section>
        </div>

        <section className="card block">
          <h2 className="block-title">All skills we found ({report.skills.length})</h2>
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
            <p className="muted">We couldn't find any skills. Add a "Skills" section that lists the tools and languages you know.</p>
          )}
        </section>
      </details>

      <p className="disclaimer">
        This score is a helpful guide based on clear checks. It is not an official company score and can't promise a job.
        {" "}<Link to="/method" style={{ textDecoration: "underline" }}>How the score works</Link>
      </p>
    </div>
  );
}
