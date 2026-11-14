import { useEffect, useRef, useState, type DragEvent } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { AlertCircle, FileText, Loader2, Lock, Sparkles, UploadCloud, X } from "lucide-react";
import { ROLES } from "../lib/roles";
import { analyzeResume, resolveTarget, type Target } from "../lib/analyze";
import { parseResume, ParseError, type ParsedResume } from "../lib/parse";
import { saveReport } from "../lib/storage";
import { SAMPLE_RESUME } from "../lib/sample";

type Mode = "role" | "custom" | "general";

export default function Analyze() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const location = useLocation();
  const fromBuilder = (location.state as { builderText?: string; builderName?: string } | null) ?? null;
  const [builderText, setBuilderText] = useState<string | null>(fromBuilder?.builderText ?? null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [sample, setSample] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [mode, setMode] = useState<Mode>("role");
  const [roleId, setRoleId] = useState(ROLES[0].id);
  const [jobTitle, setJobTitle] = useState("");
  const [jobText, setJobText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (params.get("sample")) {
      setSample(true);
      setFile(null);
      setRoleId("backend");
    }
  }, [params]);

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
    if (!file && !sample && !builderText) return setError("Choose a resume file first.");
    const target = buildTarget();
    if (target.kind === "custom") {
      if (jobText.trim().length < 30) return setError("Paste the full job description (at least a few sentences).");
      if (!resolveTarget(target)?.required.length) {
        return setError("We couldn't find any recognisable skills in that job description. Try pasting the requirements section.");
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
        throw new ParseError("Almost no text could be read from this file. If it's a scanned image, export a text-based PDF and try again.");
      }
      const report = analyzeResume(parsed, builderText ? `${fromBuilder?.builderName || "My resume"} (Resume Builder)` : sample ? "Sample resume (fictional)" : file!.name, target);
      saveReport(report);
      navigate(`/report/${report.id}`);
    } catch (err) {
      setError(err instanceof ParseError ? err.message : "Something went wrong while analyzing this file.");
      setBusy(false);
    }
  }

  const hasInput = Boolean(file || sample || builderText);

  return (
    <div className="container page narrow">
      <p className="eyebrow">Resume check</p>
      <h1 className="page-title">Analyze your resume</h1>
      <p className="page-sub">Two quick steps. Everything runs locally in your browser.</p>

      <section className="card block">
        <h2 className="block-title"><span className="badge-num">1</span> Your resume</h2>
        {!hasInput ? (
          <div
            className={`dropzone ${dragging ? "is-dragging" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            onClick={() => inputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
          >
            <span className="drop-icon"><UploadCloud size={28} /></span>
            <p><strong>Drop your resume here</strong> or click to browse</p>
            <p className="muted small">PDF, DOCX or TXT · up to 5 MB</p>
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
            <FileText size={22} />
            <div className="file-meta">
              <strong>{builderText ? `${fromBuilder?.builderName || "My resume"} (from Resume Builder)` : sample ? "Sample resume (fictional student)" : file!.name}</strong>
              <span className="muted small">{builderText ? "Created in the builder" : sample ? "Built-in example" : `${(file!.size / 1024).toFixed(0)} KB`}</span>
            </div>
            <button className="icon-btn" onClick={() => { setFile(null); setSample(false); setBuilderText(null); }} aria-label="Remove file"><X size={18} /></button>
          </div>
        )}
        {!hasInput && (
          <button className="link-btn" onClick={() => { setSample(true); setRoleId("backend"); }}>
            <Sparkles size={15} /> No resume handy? Use a sample
          </button>
        )}
      </section>

      <section className="card block">
        <h2 className="block-title"><span className="badge-num">2</span> What are you applying for?</h2>
        <div className="tabs" role="tablist">
          {([["role", "Choose a role"], ["custom", "Paste a job description"], ["general", "General review"]] as const).map(([m, label]) => (
            <button key={m} role="tab" aria-selected={mode === m} className={`tab ${mode === m ? "active" : ""}`} onClick={() => setMode(m)}>{label}</button>
          ))}
        </div>

        {mode === "role" && (
          <div className="role-grid">
            {ROLES.map((r) => (
              <label key={r.id} className={`role-option ${roleId === r.id ? "selected" : ""}`}>
                <input type="radio" name="role" value={r.id} checked={roleId === r.id} onChange={() => setRoleId(r.id)} />
                <strong>{r.title}</strong>
                <span className="muted small">{r.blurb}</span>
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
              <span>Job description</span>
              <textarea rows={8} value={jobText} onChange={(e) => setJobText(e.target.value)} placeholder="Paste the requirements or the full job post here…" />
            </label>
          </div>
        )}

        {mode === "general" && (
          <p className="muted">We'll score structure, skills breadth, projects, education and experience without comparing to a specific job. Job matching and the roadmap need a target role.</p>
        )}
      </section>

      {error && <div className="alert" role="alert"><AlertCircle size={18} /> {error}</div>}

      <div className="run-row">
        <button className="btn btn-primary btn-lg" onClick={run} disabled={busy}>
          {busy ? <><Loader2 size={18} className="spin" /> Analyzing…</> : "Analyze resume"}
        </button>
        <p className="muted small"><Lock size={13} /> The file is read on this device and is not uploaded.</p>
      </div>
    </div>
  );
}
