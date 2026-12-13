import { useRef, useState, type DragEvent } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { AlertCircle, ArrowRight, FileText, Loader2, Lock, PenLine, Sparkles, UploadCloud, X } from "lucide-react";
import { ROLES } from "../lib/roles";
import { analyzeResume, resolveTarget, type Target } from "../lib/analyze";
import { parseResume, ParseError, type ParsedResume } from "../lib/parse";
import { saveReport } from "../lib/storage";
import { SAMPLE_RESUME } from "../lib/sample";

type Mode = "role" | "custom" | "general";

const MODES: [Mode, string][] = [
  ["role", "Pick a job"],
  ["custom", "Paste a job post"],
  ["general", "Just check my resume"],
];

export default function Analyze() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const location = useLocation();
  const fromBuilder = (location.state as { builderText?: string; builderName?: string } | null) ?? null;
  const [builderText, setBuilderText] = useState<string | null>(fromBuilder?.builderText ?? null);
  const inputRef = useRef<HTMLInputElement>(null);
  const startWithSample = Boolean(params.get("sample")) && !fromBuilder?.builderText;

  const [file, setFile] = useState<File | null>(null);
  const [sample, setSample] = useState(startWithSample);
  const [dragging, setDragging] = useState(false);
  const [mode, setMode] = useState<Mode>("role");
  const [roleId, setRoleId] = useState(startWithSample ? "backend" : ROLES[0].id);
  const [jobTitle, setJobTitle] = useState("");
  const [jobText, setJobText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function pick(f: File | undefined | null) {
    if (!f) return;
    setError(null);
    setSample(false);
    setBuilderText(null);
    setFile(f);
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setDragging(false);
    pick(e.dataTransfer.files?.[0]);
  }

  function buildTarget(): Target {
    if (mode === "role") return { kind: "role", roleId };
    if (mode === "custom") return { kind: "custom", title: jobTitle, description: jobText };
    return { kind: "general" };
  }

  async function run() {
    setError(null);
    if (!file && !sample && !builderText) return setError("Please add your resume file first (step 1).");
    const target = buildTarget();
    if (target.kind === "custom") {
      if (jobText.trim().length < 30) return setError("Please paste the full job post (at least a few sentences).");
      if (!resolveTarget(target)?.required.length) {
        return setError("We couldn't find any skills in that job post. Try pasting the part that lists the requirements.");
      }
    }
    setBusy(true);
    try {
      const parsed: ParsedResume = builderText
        ? { text: builderText, pages: 1, format: "TXT" }
        : sample
          ? { text: SAMPLE_RESUME, pages: 1, format: "TXT" }
          : await parseResume(file!);
      if (parsed.text.trim().length < 50) {
        throw new ParseError("We could read almost no text from this file. If it is a photo or scan, please use the original PDF or Word file.");
      }
      const report = analyzeResume(parsed, builderText ? `${fromBuilder?.builderName || "My resume"} (Resume Maker)` : sample ? "Sample resume (made up)" : file!.name, target);
      saveReport(report);
      navigate(`/report/${report.id}`);
    } catch (err) {
      setError(err instanceof ParseError ? err.message : "Something went wrong while reading this file. Please try another file.");
      setBusy(false);
    }
  }

  const hasInput = Boolean(file || sample || builderText);

  return (
    <div className="container page narrow">
      <p className="eyebrow">Check resume</p>
      <h1 className="page-title">Check your resume</h1>
      <p className="page-sub">Two quick steps. It takes less than a minute, and your file stays on your device.</p>

      <section className="card block">
        <h2 className="block-title"><span className="badge-num">1</span> Add your resume</h2>
        {!hasInput ? (
          <div
            className={`dropzone ${dragging ? "is-dragging" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            onClick={() => inputRef.current?.click()}
            role="button"
            tabIndex={0}
            aria-label="Choose your resume file"
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
          >
            <span className="drop-icon"><UploadCloud size={30} /></span>
            <strong>Choose your resume file</strong>
            <span className="small">PDF, Word (DOCX) or TXT · up to 5 MB</span>
            <span className="btn btn-primary"><UploadCloud size={18} /> Choose file</span>
            <input
              ref={inputRef}
              type="file"
              hidden
              accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
              onChange={(e) => { pick(e.target.files?.[0]); e.target.value = ""; }}
            />
          </div>
        ) : (
          <div className="file-pill">
            <FileText size={24} />
            <div className="file-meta">
              <strong>{builderText ? `${fromBuilder?.builderName || "My resume"} (from Resume Maker)` : sample ? "Sample resume (a made-up student)" : file!.name}</strong>
              <span className="muted small">{builderText ? "Made with the Resume Maker" : sample ? "Example to try the tool" : `${(file!.size / 1024).toFixed(0)} KB · ready`}</span>
            </div>
            <button className="icon-btn" onClick={() => { setFile(null); setSample(false); setBuilderText(null); }} aria-label="Remove file"><X size={18} /></button>
          </div>
        )}
        {!hasInput && (
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <button className="link-btn" onClick={() => { setSample(true); setRoleId("backend"); }}>
              <Sparkles size={16} /> No resume? Try a sample
            </button>
            <Link to="/builder" className="link-btn"><PenLine size={16} /> Make a new resume instead</Link>
          </div>
        )}
      </section>

      <section className="card block">
        <h2 className="block-title"><span className="badge-num">2</span> Which job do you want?</h2>
        <p className="block-sub">We compare your resume with the skills this job needs.</p>
        <div className="tabs" role="tablist">
          {MODES.map(([m, label]) => (
            <button key={m} role="tab" aria-selected={mode === m} className={`tab ${mode === m ? "active" : ""}`} onClick={() => setMode(m)}>{label}</button>
          ))}
        </div>

        {mode === "role" && (
          <div className="role-grid" role="radiogroup" aria-label="Job">
            {ROLES.map((r) => (
              <label key={r.id} className={`role-option ${roleId === r.id ? "selected" : ""}`}>
                <input type="radio" name="role" value={r.id} checked={roleId === r.id} onChange={() => setRoleId(r.id)} />
                <span className="radio" aria-hidden="true" />
                <span className="role-text">
                  <strong>{r.title}</strong>
                  <span className="muted small">{r.blurb}</span>
                </span>
              </label>
            ))}
          </div>
        )}

        {mode === "custom" && (
          <div className="form-stack">
            <label className="field">
              <span>Job title (optional)</span>
              <input value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} placeholder="e.g. Software Engineer Intern" />
            </label>
            <label className="field">
              <span>Job post</span>
              <textarea rows={8} value={jobText} onChange={(e) => setJobText(e.target.value)} placeholder="Copy the job post from the website and paste it here…" />
              <span className="hint">Tip: the part that lists "Requirements" or "Skills" works best.</span>
            </label>
          </div>
        )}

        {mode === "general" && (
          <p className="muted">We'll check the layout, skills, projects, education and experience in your resume. To see missing skills and get a learning plan, pick a job instead.</p>
        )}
      </section>

      {error && <div className="alert" role="alert"><AlertCircle size={18} /> {error}</div>}

      <div className="run-row">
        <button className="btn btn-primary btn-lg" onClick={run} disabled={busy}>
          {busy ? <><Loader2 size={18} className="spin" /> Checking…</> : <>Check my resume <ArrowRight size={18} /></>}
        </button>
        <p className="muted small"><Lock size={14} /> Your file is read on this device. It is not uploaded.</p>
      </div>
    </div>
  );
}
