import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ROLES } from "../lib/roles";
import { SKILL_BY_ID } from "../lib/skills";

const WEIGHTS = [
  ["Skills", 30, "Do you have the skills the job needs? Do you have a clear Skills section?"],
  ["Projects", 20, "Two or more projects, the tools you used, a GitHub or demo link, and results with numbers."],
  ["Education", 15, "Your degree, college, years, and your CGPA or percentage."],
  ["Experience", 15, "Internships or jobs, with points that start with an action word and show results."],
  ["Layout", 10, "Email, phone, LinkedIn or GitHub, clear section names, and a length of 250–900 words."],
  ["Certificates & awards", 10, "Courses and certificates, plus awards, hackathons, ranks or leadership roles."],
] as const;

export default function Method() {
  return (
    <div className="container page narrow">
      <p className="eyebrow">Help</p>
      <h1 className="page-title">How the score works</h1>
      <p className="page-sub">Every point in your score comes from a simple check you can see. Nothing is hidden.</p>

      <section className="card block">
        <h2 className="block-title">Resume score (out of 100)</h2>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Part</th><th>Points</th><th>What we check</th></tr></thead>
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
        <p className="formula" style={{ marginTop: 0, marginBottom: 14 }}>Match = skills you have ÷ skills the job needs × 100</p>
        <p className="muted">Example: if a job needs 5 skills and your resume shows 3 of them, your match is 60%. If you paste a job post, we use the skills we find in that post.</p>
      </section>

      <section className="card block">
        <h2 className="block-title">Easy for computers to read (ATS)</h2>
        <p className="muted">Many companies use software called an ATS (Applicant Tracking System) to read resumes. We run 8 checks: can the text be read, file type, section names, contact details, keywords, special symbols, layout and length. A pass counts fully, a warning counts half. This is a guide, not a promise for any one company.</p>
      </section>

      <section className="card block">
        <h2 className="block-title">Jobs and the skills they need</h2>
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
        <h2 className="block-title">Your privacy</h2>
        <p className="muted">Your file is read inside your own browser. The text of your resume is never uploaded or stored anywhere else. Only the result is saved on your device, and you can delete it any time from My reports.</p>
      </section>

      <div className="center"><Link to="/analyze" className="btn btn-primary btn-lg">Check my resume <ArrowRight size={18} /></Link></div>
    </div>
  );
}
