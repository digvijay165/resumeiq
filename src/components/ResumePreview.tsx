import { dateRange, lines, SKILL_ROWS, type ResumeData, type Template } from "../lib/builder";

export default function ResumePreview({ data: d, template }: { data: ResumeData; template: Template }) {
  const contact = [d.email, d.phone, d.location, d.linkedin, d.github, d.website].filter(Boolean);
  const education = d.education.filter((e) => e.degree || e.school);
  const experience = d.experience.filter((e) => e.role || e.company);
  const projects = d.projects.filter((p) => p.name);
  const skills = SKILL_ROWS.filter((r) => d.skills[r.key].trim());
  const certs = lines(d.certifications);
  const achievements = lines(d.achievements);
  const isEmpty = !d.name && !education.length && !projects.length && !skills.length;

  return (
    <article className={`resume-paper tpl-${template}`} aria-label="Resume preview">
      <header className="rp-header">
        <h1 className="rp-name">{d.name || "Your Name"}</h1>
        {d.headline && <p className="rp-headline">{d.headline}</p>}
        {contact.length > 0 && (
          <p className="rp-contact">{contact.map((c) => <span key={c}>{c}</span>)}</p>
        )}
      </header>

      {isEmpty && <p className="rp-empty rp-section">Start filling in the form and your resume will appear here.</p>}

      {d.summary.trim() && (
        <section className="rp-section">
          <h2>Summary</h2>
          <p>{d.summary}</p>
        </section>
      )}

      {education.length > 0 && (
        <section className="rp-section">
          <h2>Education</h2>
          {education.map((e) => (
            <div className="rp-item" key={e.id}>
              <div className="rp-row"><h3>{e.degree}</h3><span className="rp-date">{dateRange(e.start, e.end)}</span></div>
              <div className="rp-row"><span className="rp-sub">{e.school}</span>{e.score && <span className="rp-date">{e.score}</span>}</div>
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section className="rp-section rp-skills">
          <h2>Skills</h2>
          {skills.map((r) => <p key={r.key}><b>{r.label}:</b> {d.skills[r.key]}</p>)}
        </section>
      )}

      {experience.length > 0 && (
        <section className="rp-section">
          <h2>Experience</h2>
          {experience.map((e) => (
            <div className="rp-item" key={e.id}>
              <div className="rp-row"><h3>{e.role}</h3><span className="rp-date">{dateRange(e.start, e.end)}</span></div>
              <p className="rp-sub">{[e.company, e.location].filter(Boolean).join(" · ")}</p>
              {lines(e.bullets).length > 0 && <ul>{lines(e.bullets).map((b, i) => <li key={i}>{b}</li>)}</ul>}
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section className="rp-section">
          <h2>Projects</h2>
          {projects.map((p) => (
            <div className="rp-item" key={p.id}>
              <div className="rp-row"><h3>{p.name}{p.tech && <span className="rp-sub" style={{ fontWeight: 400 }}> | {p.tech}</span>}</h3>{p.link && <span className="rp-link">{p.link}</span>}</div>
              {lines(p.bullets).length > 0 && <ul>{lines(p.bullets).map((b, i) => <li key={i}>{b}</li>)}</ul>}
            </div>
          ))}
        </section>
      )}

      {certs.length > 0 && (
        <section className="rp-section">
          <h2>Certifications</h2>
          <div className="rp-item"><ul>{certs.map((c, i) => <li key={i}>{c}</li>)}</ul></div>
        </section>
      )}

      {achievements.length > 0 && (
        <section className="rp-section">
          <h2>Achievements</h2>
          <div className="rp-item"><ul>{achievements.map((c, i) => <li key={i}>{c}</li>)}</ul></div>
        </section>
      )}
    </article>
  );
}
