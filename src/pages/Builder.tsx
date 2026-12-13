import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, Download, Gauge, Plus, RotateCcw, Sparkles, Trash2 } from "lucide-react";
import ResumePreview from "../components/ResumePreview";
import {
  completeness, EMPTY_RESUME, EXAMPLE_RESUME, loadDraft, newEducation, newExperience, newProject, resumeToText, saveDraft,
  SKILL_ROWS, type Education, type Experience, type Project, type ResumeData, type Template,
} from "../lib/builder";
import { ROLES } from "../lib/roles";
import { extractSkills, SKILL_BY_ID } from "../lib/skills";

function Section({ title, count, defaultOpen = false, children }: { title: string; count?: string; defaultOpen?: boolean; children: ReactNode }) {
  return (
    <details className="card block acc" open={defaultOpen}>
      <summary>
        <h2 className="block-title">{title}</h2>
        {count && <span className="count">{count}</span>}
        <ChevronDown size={20} className="chev" />
      </summary>
      {children}
    </details>
  );
}

function Field({ label, hint, value, onChange, placeholder, type = "text" }: {
  label: string; hint?: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <input type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      {hint && <span className="hint">{hint}</span>}
    </label>
  );
}

function Area({ label, hint, value, onChange, placeholder, rows = 4 }: {
  label: string; hint?: string; value: string; onChange: (v: string) => void; placeholder?: string; rows?: number;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <textarea rows={rows} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      {hint && <span className="hint">{hint}</span>}
    </label>
  );
}

const BULLET_HINT = "One point per line. Start with a verb (Built, Designed, Improved) and end with a result.";

export default function Builder() {
  const navigate = useNavigate();
  const [{ data: initialData, template: initialTemplate }] = useState(loadDraft);
  const [data, setData] = useState<ResumeData>(initialData);
  const [template, setTemplate] = useState<Template>(initialTemplate);
  const [roleId, setRoleId] = useState("fullstack");

  useEffect(() => saveDraft(data, template), [data, template]);

  const set = <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => setData((d) => ({ ...d, [key]: value }));
  const setSkill = (key: keyof ResumeData["skills"], value: string) => setData((d) => ({ ...d, skills: { ...d.skills, [key]: value } }));

  function updateItem<T extends { id: string }>(key: "education" | "experience" | "projects", id: string, patch: Partial<T>) {
    setData((d) => ({ ...d, [key]: (d[key] as unknown as T[]).map((item) => (item.id === id ? { ...item, ...patch } : item)) }));
  }
  function removeItem(key: "education" | "experience" | "projects", id: string) {
    setData((d) => ({ ...d, [key]: (d[key] as { id: string }[]).filter((item) => item.id !== id) }));
  }

  const done = completeness(data);
  const role = ROLES.find((r) => r.id === roleId)!;
  const listedSkills = useMemo(() => new Set(extractSkills(Object.values(data.skills).join(", "))), [data.skills]);
  const roleGaps = role.required.filter((s) => !listedSkills.has(s));

  function analyze() {
    navigate("/analyze", { state: { builderText: resumeToText(data), builderName: data.name } });
  }

  function reset() {
    if (!confirm("Clear every field in the builder? This can't be undone.")) return;
    setData({ ...EMPTY_RESUME, education: [newEducation()], projects: [newProject()] });
  }

  function loadExample() {
    const hasContent = data.name || data.summary || data.projects.some((p) => p.name);
    if (hasContent && !confirm("Replace your current draft with the example resume?")) return;
    setData(structuredClone(EXAMPLE_RESUME));
  }

  return (
    <div className="container page">
      <div className="report-head no-print">
        <div>
          <p className="eyebrow">Make resume</p>
          <h1 className="page-title">Make your resume</h1>
          <p className="page-sub">Fill in each part below. Your resume appears on the right as you type, and your work is saved on this device automatically.</p>
        </div>
      </div>

      <div className="sticky-bar no-print">
        <div className="builder-toolbar">
          <div className="completion">
            <span className="small muted">Done</span>
            <div className="bar"><span className="bar-fill tone-brand" style={{ width: `${done}%` }} /></div>
            <strong className="small">{done}%</strong>
          </div>
          <div className="group">
            <button className="btn btn-ghost btn-sm" onClick={loadExample}><Sparkles size={15} /> See an example</button>
            <button className="btn btn-ghost btn-sm btn-danger" onClick={reset}><RotateCcw size={15} /> Start over</button>
            <button className="btn btn-ghost btn-sm" onClick={() => window.print()}><Download size={15} /> Download PDF</button>
            <button className="btn btn-primary btn-sm" onClick={analyze}><Gauge size={15} /> Check my score</button>
          </div>
        </div>
      </div>

      <div className="builder">
        <div className="builder-form no-print">
          <Section title="Personal details" defaultOpen>
            <div className="form-stack">
              <div className="grid-2">
                <Field label="Full name" value={data.name} onChange={(v) => set("name", v)} placeholder="Priya Nair" />
                <Field label="Headline" value={data.headline} onChange={(v) => set("headline", v)} placeholder="B.Tech CSE · Aspiring Backend Developer" />
                <Field label="Email" type="email" value={data.email} onChange={(v) => set("email", v)} placeholder="you@example.com" />
                <Field label="Phone" type="tel" value={data.phone} onChange={(v) => set("phone", v)} placeholder="+91 98765 43210" />
                <Field label="Location" value={data.location} onChange={(v) => set("location", v)} placeholder="City, Country" />
                <Field label="LinkedIn" value={data.linkedin} onChange={(v) => set("linkedin", v)} placeholder="linkedin.com/in/your-name" />
                <Field label="GitHub" value={data.github} onChange={(v) => set("github", v)} placeholder="github.com/your-name" />
                <Field label="Portfolio (optional)" value={data.website} onChange={(v) => set("website", v)} placeholder="yourname.dev" />
              </div>
            </div>
          </Section>

          <Section title="Summary" count={data.summary ? `${data.summary.length} chars` : undefined}>
            <Area
              label="Professional summary"
              rows={3}
              value={data.summary}
              onChange={(v) => set("summary", v)}
              placeholder="Second-year CSE student who builds web apps with React and FastAPI. Looking for a backend internship…"
              hint="2–3 factual sentences: your degree and year, your focus, and the role you want."
            />
          </Section>

          <Section title="Education" count={`${data.education.length}`}>
            {data.education.map((e, i) => (
              <div className="entry" key={e.id}>
                <div className="entry-head">
                  <strong>Education {i + 1}</strong>
                  <button className="icon-btn" onClick={() => removeItem("education", e.id)} aria-label="Remove education"><Trash2 size={16} /></button>
                </div>
                <div className="grid-2">
                  <Field label="Degree / class" value={e.degree} onChange={(v) => updateItem<Education>("education", e.id, { degree: v })} placeholder="B.Tech in Computer Science" />
                  <Field label="Institution" value={e.school} onChange={(v) => updateItem<Education>("education", e.id, { school: v })} placeholder="Institute name" />
                  <Field label="Start" value={e.start} onChange={(v) => updateItem<Education>("education", e.id, { start: v })} placeholder="2024" />
                  <Field label="End (or expected)" value={e.end} onChange={(v) => updateItem<Education>("education", e.id, { end: v })} placeholder="2028" />
                  <Field label="CGPA / percentage" value={e.score} onChange={(v) => updateItem<Education>("education", e.id, { score: v })} placeholder="CGPA 8.5 / 10" />
                </div>
              </div>
            ))}
            <button className="btn btn-soft btn-sm" onClick={() => set("education", [...data.education, newEducation()])}><Plus size={15} /> Add education</button>
          </Section>

          <Section title="Skills">
            <div className="form-stack">
              <label className="field">
                <span>Target role (for keyword hints)</span>
                <select value={roleId} onChange={(e) => setRoleId(e.target.value)}>
                  {ROLES.map((r) => <option key={r.id} value={r.id}>{r.title}</option>)}
                </select>
              </label>
              {roleGaps.length > 0 ? (
                <div className="mini-tip">
                  <Sparkles size={16} />
                  <span>
                    {role.title} roles usually ask for: <strong>{roleGaps.map((s) => SKILL_BY_ID.get(s)?.name).join(", ")}</strong>.
                    Add them only if you can use them.
                  </span>
                </div>
              ) : (
                <div className="mini-tip"><Sparkles size={16} /><span>You list every core skill for {role.title}. Nice.</span></div>
              )}
              {SKILL_ROWS.map((r) => (
                <Field key={r.key} label={r.label} value={data.skills[r.key]} onChange={(v) => setSkill(r.key, v)} placeholder={r.placeholder} />
              ))}
            </div>
          </Section>

          <Section title="Projects" count={`${data.projects.length}`}>
            {data.projects.map((p, i) => (
              <div className="entry" key={p.id}>
                <div className="entry-head">
                  <strong>Project {i + 1}</strong>
                  <button className="icon-btn" onClick={() => removeItem("projects", p.id)} aria-label="Remove project"><Trash2 size={16} /></button>
                </div>
                <div className="grid-2">
                  <Field label="Project name" value={p.name} onChange={(v) => updateItem<Project>("projects", p.id, { name: v })} placeholder="CampusConnect" />
                  <Field label="Tech stack" value={p.tech} onChange={(v) => updateItem<Project>("projects", p.id, { tech: v })} placeholder="React, FastAPI, PostgreSQL" />
                </div>
                <Field label="Link (GitHub or live demo)" value={p.link} onChange={(v) => updateItem<Project>("projects", p.id, { link: v })} placeholder="github.com/you/project" />
                <Area label="What you did" value={p.bullets} onChange={(v) => updateItem<Project>("projects", p.id, { bullets: v })} placeholder={"Built a…\nImplemented…"} hint={BULLET_HINT} />
              </div>
            ))}
            <button className="btn btn-soft btn-sm" onClick={() => set("projects", [...data.projects, newProject()])}><Plus size={15} /> Add project</button>
          </Section>

          <Section title="Experience & internships" count={`${data.experience.length}`}>
            {data.experience.length === 0 && <p className="muted small" style={{ marginBottom: 12 }}>No internships yet? That's fine for students. Strong projects carry the resume.</p>}
            {data.experience.map((e, i) => (
              <div className="entry" key={e.id}>
                <div className="entry-head">
                  <strong>Experience {i + 1}</strong>
                  <button className="icon-btn" onClick={() => removeItem("experience", e.id)} aria-label="Remove experience"><Trash2 size={16} /></button>
                </div>
                <div className="grid-2">
                  <Field label="Role" value={e.role} onChange={(v) => updateItem<Experience>("experience", e.id, { role: v })} placeholder="Web Development Intern" />
                  <Field label="Company" value={e.company} onChange={(v) => updateItem<Experience>("experience", e.id, { company: v })} placeholder="Company name" />
                  <Field label="Start" value={e.start} onChange={(v) => updateItem<Experience>("experience", e.id, { start: v })} placeholder="May 2025" />
                  <Field label="End" value={e.end} onChange={(v) => updateItem<Experience>("experience", e.id, { end: v })} placeholder="Jul 2025 or Present" />
                </div>
                <Field label="Location" value={e.location} onChange={(v) => updateItem<Experience>("experience", e.id, { location: v })} placeholder="Remote" />
                <Area label="What you achieved" value={e.bullets} onChange={(v) => updateItem<Experience>("experience", e.id, { bullets: v })} placeholder={"Built…\nReduced… by 30%"} hint={BULLET_HINT} />
              </div>
            ))}
            <button className="btn btn-soft btn-sm" onClick={() => set("experience", [...data.experience, newExperience()])}><Plus size={15} /> Add experience</button>
          </Section>

          <Section title="Certifications & achievements">
            <div className="form-stack">
              <Area label="Certifications" rows={3} value={data.certifications} onChange={(v) => set("certifications", v)} placeholder="NPTEL Python for Data Science, 2025" hint="One per line." />
              <Area label="Achievements" rows={3} value={data.achievements} onChange={(v) => set("achievements", v)} placeholder="Finalist, college hackathon 2025 (top 10 of 80 teams)" hint="One per line. Hackathons, ranks, scholarships, leadership roles." />
            </div>
          </Section>
        </div>

        <div className="builder-preview">
          <div className="builder-toolbar no-print" style={{ marginBottom: 12 }}>
            <strong>Your resume (live preview)</strong>
            <div className="tabs template-pick" role="tablist" style={{ margin: 0 }}>
              {(["classic", "modern"] as const).map((t) => (
                <button key={t} role="tab" aria-selected={template === t} className={`tab ${template === t ? "active" : ""}`} onClick={() => setTemplate(t)}>
                  {t === "classic" ? "Classic" : "Modern"}
                </button>
              ))}
            </div>
          </div>
          <div className="preview-frame">
            <ResumePreview data={data} template={template} />
          </div>
        </div>
      </div>
    </div>
  );
}
