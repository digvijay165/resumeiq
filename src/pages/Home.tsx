import { Link } from "react-router-dom";
import {
  ArrowRight, BadgeCheck, Briefcase, CheckCircle2, FileUp, Gauge, Lightbulb, Lock, Map, PenLine, ScanSearch, Sparkles, Target,
} from "lucide-react";
import ScoreRing from "../components/ScoreRing";
import { SKILLS } from "../lib/skills";
import { ROLES } from "../lib/roles";

const FEATURES = [
  { icon: PenLine, title: "Resume builder", text: "Fill a guided form and get a clean, ATS-friendly resume with live preview." },
  { icon: FileUp, title: "PDF & DOCX upload", text: "Drop in an existing resume. Text is extracted right in your browser." },
  { icon: Gauge, title: "Score out of 100", text: "Six weighted categories, every point traced to a specific check." },
  { icon: BadgeCheck, title: "ATS compatibility", text: "Readable text, headings, contact details, keywords and layout." },
  { icon: Target, title: "Job matching", text: "Compare against role profiles or paste any job description." },
  { icon: ScanSearch, title: "Skill detection", text: "Finds technical and soft skills and groups them by area." },
  { icon: Lightbulb, title: "Improvement tips", text: "Prioritised fixes and stronger rewrites of your weak bullet points." },
  { icon: Map, title: "Career roadmap", text: "A week-by-week plan for missing skills, with progress tracking." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="blob blob-1" aria-hidden="true" />
        <span className="blob blob-2" aria-hidden="true" />
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="pill-badge"><b>NEW</b> Build a resume from scratch, then score it</span>
              <h1>
                Build, check and <span className="grad-text">level up</span> your resume.
              </h1>
              <p className="lead">
                Create an ATS-friendly resume in minutes, or upload the one you have. Get an explainable score,
                skill-gap analysis, job matching and a learning roadmap.
              </p>
              <div className="hero-actions">
                <Link to="/analyze" className="btn btn-primary btn-lg">Check my resume <ArrowRight size={18} /></Link>
                <Link to="/builder" className="btn btn-ghost btn-lg"><PenLine size={18} /> Build a resume</Link>
              </div>
              <p className="privacy-note"><Lock size={14} /> Private by design: nothing is uploaded to a server.</p>
            </div>

            <div className="hero-visual">
              <div className="hero-card card" aria-label="Example report preview">
                <div className="hero-card-top">
                  <ScoreRing score={72} size={116} label="score" />
                  <div>
                    <p className="muted small">Example report · Backend Developer</p>
                    <p className="hero-match"><strong className="grad-text">63%</strong> skill match</p>
                    <p className="muted small">5 of 8 required skills found</p>
                  </div>
                </div>
                <div className="bar"><span className="bar-fill tone-grad" style={{ width: "63%" }} /></div>
                <div className="chip-row">
                  {["Python", "SQL", "REST APIs", "Git", "PostgreSQL"].map((s) => <span key={s} className="chip chip-good">{s}</span>)}
                  {["FastAPI", "Docker", "JWT"].map((s) => <span key={s} className="chip chip-miss">{s}</span>)}
                </div>
                <div className="mini-tip">
                  <Lightbulb size={16} />
                  <span>Quantify your impact: add numbers such as users served or time saved.</span>
                </div>
              </div>
              <span className="float-tag float-tag-1"><CheckCircle2 size={16} /> ATS friendly</span>
              <span className="float-tag float-tag-2"><Sparkles size={16} /> 4-week roadmap ready</span>
            </div>
          </div>

          <div className="stats-strip">
            <div><strong>{SKILLS.length}+</strong><span>skills recognised</span></div>
            <div><strong>{ROLES.length}</strong><span>career role profiles</span></div>
            <div><strong>8</strong><span>ATS checks</span></div>
            <div><strong>0</strong><span>files uploaded to servers</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow center-eyebrow" style={{ display: "flex", justifyContent: "center" }}>Features</p>
          <h2 className="section-title">Everything you need for a job-ready resume</h2>
          <p className="section-sub">Built for students and early-career job seekers who want clear, honest feedback.</p>
          <div className="feature-grid">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <div className="card feature" key={title}>
                <span className="feature-icon"><Icon size={20} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">How it works</h2>
          <div className="steps">
            {[
              ["Build or upload", "Create a resume with the builder, or add a PDF, DOCX or TXT up to 5 MB."],
              ["Choose a target", "Pick a role such as Frontend or Data Analyst, or paste a real job description."],
              ["Improve and repeat", "Fix the top suggestions, learn missing skills, and re-check your score."],
            ].map(([t, d], i) => (
              <div className="card step" key={t}>
                <span className="step-num">0{i + 1}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Your next application starts here.</h2>
            <p>Build a polished resume or check the one you have. It takes less than two minutes.</p>
            <div className="actions">
              <Link to="/builder" className="btn btn-white btn-lg"><PenLine size={18} /> Build my resume</Link>
              <Link to="/analyze" className="btn btn-outline-white btn-lg">Analyze a resume <ArrowRight size={18} /></Link>
            </div>
          </div>
          <p className="disclaimer" style={{ marginTop: 18 }}>
            <Briefcase size={13} style={{ verticalAlign: "-2px" }} /> Scores are explainable estimates based on defined checks, not hiring predictions.
          </p>
        </div>
      </section>
    </>
  );
}
