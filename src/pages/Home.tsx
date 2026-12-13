import { Link } from "react-router-dom";
import {
  AlertCircle, ArrowRight, BadgeCheck, CheckCircle2, Download, Gauge, IndianRupee, Lightbulb, Lock, Map, Plus,
  Smartphone, Sparkles, Target, Timer,
} from "lucide-react";
import ScoreRing from "../components/ScoreRing";
import { IMAGES } from "../lib/images";

const FEATURES = [
  { icon: Gauge, title: "A score out of 100", text: "One simple number that shows how strong your resume is, and why." },
  { icon: BadgeCheck, title: "Can computers read it?", text: "Many companies use software to read resumes first. We check that yours can be read." },
  { icon: Target, title: "Skills the job needs", text: "Pick a job and see which skills you already have and which are missing." },
  { icon: Lightbulb, title: "Better sentences", text: "We point out weak lines like \"worked on\" and show you a stronger way to write them." },
  { icon: Map, title: "A plan to learn", text: "A week-by-week plan to learn the missing skills. Tick items off as you go." },
  { icon: Download, title: "Download as PDF", text: "Make your resume here and save it as a clean PDF, ready to send." },
];

const FAQ = [
  ["Is it really free?", "Yes. Every tool on this site is free. There is no sign-up and no hidden payment."],
  ["Is my resume safe?", "Yes. Your resume is read on your own phone or computer. It is never uploaded to any server, and we cannot see it."],
  ["Does it work on my phone?", "Yes. You can make and check your resume on any phone, tablet or computer with a modern browser."],
  ["What is an ATS?", "ATS means Applicant Tracking System. It is software many companies use to read resumes before a person does. If the software can't read your resume, it may never reach the hiring team."],
  ["What files can I check?", "PDF, Word (DOCX) or plain text files, up to 5 MB. Scanned photos of a resume can't be read, so use the original file."],
  ["Will a high score get me the job?", "A score is a helpful guide, not a promise. It shows you what to fix so your resume makes a better first impression."],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-tags">
              <span className="tag"><IndianRupee size={14} /> 100% free</span>
              <span className="tag"><Lock size={14} /> No sign-up</span>
              <span className="tag"><Smartphone size={14} /> Works on phone</span>
            </div>
            <h1>A better resume.<br />A better <span className="hl">chance</span>.</h1>
            <p className="lead">
              Make a clean resume in minutes, or check the one you already have. We tell you exactly what to fix, in simple words.
            </p>
            <div className="hero-actions">
              <Link to="/analyze" className="btn btn-primary btn-lg">Check my resume <ArrowRight size={18} /></Link>
              <Link to="/builder" className="btn btn-ghost btn-lg"><Plus size={18} /> Make a new resume</Link>
            </div>
            <p className="hero-note">
              <Sparkles size={15} /> No resume with you? <Link to="/analyze?sample=1">Try it with a sample</Link>
            </p>
          </div>

          <div className="hero-visual">
            <div className="hero-photo">
              <img src={IMAGES.hero.src} alt={IMAGES.hero.alt} fetchPriority="high" />
            </div>
            <div className="card score-card" aria-label="Example result">
              <div className="score-card-top">
                <ScoreRing score={78} size={78} />
                <div>
                  <strong>Good resume</strong>
                  <span className="muted small">Example result</span>
                </div>
              </div>
              <ul>
                <li><CheckCircle2 size={16} className="ok-i" /> Easy for computers to read</li>
                <li><CheckCircle2 size={16} className="ok-i" /> 6 of 8 job skills found</li>
                <li><AlertCircle size={16} className="fix-i" /> Add numbers to 2 points</li>
              </ul>
            </div>
            <span className="stamp"><Timer size={16} /> Takes 2 minutes</span>
          </div>
        </div>
      </section>

      <div className="trust-strip">
        {[
          [Lock, "Private", "Your file never leaves your device"],
          [IndianRupee, "Free forever", "No payment, no account"],
          [Smartphone, "Phone friendly", "Works on any phone or laptop"],
          [CheckCircle2, "Clear advice", "Simple steps, no confusing words"],
        ].map(([Icon, title, text]) => {
          const I = Icon as typeof Lock;
          return (
            <div key={title as string}>
              <I size={24} />
              <div><strong>{title as string}</strong><span>{text as string}</span></div>
            </div>
          );
        })}
      </div>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Start here</p>
            <h2 className="section-title">What would you like to do?</h2>
          </div>
          <div className="choice-grid">
            <Link to="/analyze" className="card choice">
              <div className="choice-img"><img src={IMAGES.check.src} alt={IMAGES.check.alt} loading="lazy" /></div>
              <div className="choice-body">
                <span className="choice-kicker">I already have a resume</span>
                <h3>Check my resume</h3>
                <p>Upload your PDF or Word file. Get a score and a short list of things to fix.</p>
                <span className="go">Check now <ArrowRight size={18} /></span>
              </div>
            </Link>
            <Link to="/builder" className="card choice">
              <div className="choice-img"><img src={IMAGES.make.src} alt={IMAGES.make.alt} loading="lazy" /></div>
              <div className="choice-body">
                <span className="choice-kicker">I need a resume</span>
                <h3>Make a new resume</h3>
                <p>Fill in a simple form. See your resume take shape, then download it as a PDF.</p>
                <span className="go">Start making <ArrowRight size={18} /></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How it works</p>
            <h2 className="section-title">Three easy steps</h2>
          </div>
          <div className="steps">
            {[
              ["Add your resume", "Upload your file, or make a new resume with our simple form."],
              ["Pick the job you want", "Choose a job like Web Developer or Data Analyst, or paste a job post."],
              ["Fix and check again", "Follow the tips, update your resume, and watch your score go up."],
            ].map(([t, d], i) => (
              <div className="step" key={t}>
                <span className="step-num">{i + 1}.</span>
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
          <div className="section-head">
            <p className="eyebrow">What you get</p>
            <h2 className="section-title">Clear help, not confusing reports</h2>
            <p className="section-sub">Every tip tells you what is wrong and how to fix it.</p>
          </div>
          <div className="feature-grid">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <div className="card feature" key={title}>
                <span className="feature-icon"><Icon size={22} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container story">
          <div className="story-photo"><img src={IMAGES.team.src} alt={IMAGES.team.alt} loading="lazy" /></div>
          <div>
            <p className="eyebrow">Made for first jobs</p>
            <h2>Built for students, freshers and anyone looking for a job.</h2>
            <p>You don't need to know any special terms. Just add your resume and follow the steps. It is that simple.</p>
            <ul className="check-list">
              <li><CheckCircle2 size={20} /> Works even if you have no work experience yet</li>
              <li><CheckCircle2 size={20} /> Shows how to write your projects and skills well</li>
              <li><CheckCircle2 size={20} /> Your reports are saved on your device so you can see your progress</li>
            </ul>
            <Link to="/builder" className="btn btn-primary btn-lg">Make my resume <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">Common questions</h2>
          </div>
          <div className="faq">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q} <Plus size={20} /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="container">
        <div className="cta-band">
          <h2>Your next job starts with your resume.</h2>
          <p>It takes less than two minutes. Free, private and made to be simple.</p>
          <div className="actions">
            <Link to="/analyze" className="btn btn-white btn-lg">Check my resume <ArrowRight size={18} /></Link>
            <Link to="/builder" className="btn btn-outline-white btn-lg"><Plus size={18} /> Make a new resume</Link>
          </div>
        </div>
      </section>
    </>
  );
}
