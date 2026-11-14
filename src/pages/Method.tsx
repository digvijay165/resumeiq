import { Link } from "react-router-dom";
import { ROLES } from "../lib/roles";
import { SKILL_BY_ID } from "../lib/skills";

const WEIGHTS = [
  ["Skills relevance", 30, "Match with the target role's required skills, number of technical skills, and a dedicated Skills section."],
  ["Projects", 20, "A Projects section, two or more projects, technologies named, GitHub or demo links, measurable results."],
  ["Education", 15, "An Education section, degree, CGPA or percentage, and years."],
  ["Experience", 15, "An Experience or Internship section, action-verb bullet points, measurable impact."],
  ["Resume structure", 10, "Email, phone, LinkedIn or GitHub, standard headings, and a 250–900 word length."],
  ["Achievements & certifications", 10, "Certifications or courses; awards, hackathons, rankings or leadership."],
] as const;

export default function Method() {
  return (
    <div className="container page narrow">
      <h1 className="page-title">How scoring works</h1>
      <p className="page-sub">Every point in a ResumeIQ report comes from a check you can see. Nothing is a black box.</p>

      <section className="card block">
        <h2 className="block-title">Resume score (out of 100)</h2>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Category</th><th>Weight</th><th>What is checked</th></tr></thead>
            <tbody>
              {WEIGHTS.map(([name, w, what]) => (
                <tr key={name}><td><strong>{name}</strong></td><td>{w}</td><td className="muted">{what}</td></tr>
              ))}
              <tr><td><strong>Total</strong></td><td><strong>100</strong></td><td /></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="card block">
        <h2 className="block-title">Job match</h2>
        <p className="formula">Match = matched required skills ÷ total required skills × 100</p>
        <p className="muted">For example, if a role needs 5 skills and 3 are on your resume, the match is 60%. When you paste a job description, the required skills are the ones ResumeIQ recognises in that text.</p>
      </section>

      <section className="card block">
        <h2 className="block-title">ATS compatibility</h2>
        <p className="muted">Eight checks: readable text, file format, standard headings, contact details, keyword coverage, icons and special characters, layout, and length. A pass counts fully, a warning counts half. It is an estimate, not a guarantee for any particular employer.</p>
      </section>

      <section className="card block">
        <h2 className="block-title">Role profiles</h2>
        <div className="role-table">
          {ROLES.map((r) => (
            <div key={r.id} className="role-row">
              <strong>{r.title}</strong>
              <div className="chip-row">{r.required.map((s) => <span key={s} className="chip">{SKILL_BY_ID.get(s)?.name}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="card block">
        <h2 className="block-title">Privacy</h2>
        <p className="muted">Your file is read with in-browser PDF and DOCX parsers. The resume text is never uploaded or stored. Only the resulting report is saved in this browser's local storage, and you can delete it any time from the dashboard.</p>
      </section>

      <div className="center"><Link to="/analyze" className="btn btn-primary btn-lg">Analyze a resume</Link></div>
    </div>
  );
}
