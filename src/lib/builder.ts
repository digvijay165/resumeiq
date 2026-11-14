export interface Education { id: string; degree: string; school: string; start: string; end: string; score: string }
export interface Experience { id: string; role: string; company: string; location: string; start: string; end: string; bullets: string }
export interface Project { id: string; name: string; tech: string; link: string; bullets: string }

export interface ResumeData {
  name: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  website: string;
  summary: string;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: { languages: string; frameworks: string; databases: string; tools: string; soft: string };
  certifications: string;
  achievements: string;
}

export type Template = "classic" | "modern";

const uid = () => crypto.randomUUID();

export const newEducation = (): Education => ({ id: uid(), degree: "", school: "", start: "", end: "", score: "" });
export const newExperience = (): Experience => ({ id: uid(), role: "", company: "", location: "", start: "", end: "", bullets: "" });
export const newProject = (): Project => ({ id: uid(), name: "", tech: "", link: "", bullets: "" });

export const EMPTY_RESUME: ResumeData = {
  name: "", headline: "", email: "", phone: "", location: "", linkedin: "", github: "", website: "",
  summary: "",
  education: [newEducation()],
  experience: [],
  projects: [newProject()],
  skills: { languages: "", frameworks: "", databases: "", tools: "", soft: "" },
  certifications: "",
  achievements: "",
};

/** A fictional example used by the "Load example" button. */
export const EXAMPLE_RESUME: ResumeData = {
  name: "Priya Nair",
  headline: "B.Tech Computer Science · Aspiring Full Stack Developer",
  email: "priya.nair@example.com",
  phone: "+91 91234 56789",
  location: "Bengaluru, India",
  linkedin: "linkedin.com/in/priya-sample",
  github: "github.com/priya-sample",
  website: "",
  summary: "Second-year Computer Science student who builds full stack web apps with React and Node.js. Looking for a software development internship where I can ship features used by real users.",
  education: [
    { id: uid(), degree: "B.Tech in Computer Science and Engineering", school: "Example Institute of Technology", start: "2024", end: "2028", score: "CGPA 8.7 / 10" },
    { id: uid(), degree: "Class XII (CBSE)", school: "Example Public School", start: "2022", end: "2024", score: "93%" },
  ],
  experience: [
    {
      id: uid(), role: "Web Development Intern", company: "Example Labs", location: "Remote", start: "May 2025", end: "Jul 2025",
      bullets: "Built 6 REST API endpoints in Node.js and Express for the internal admin dashboard\nReduced page load time by 35% by adding pagination and caching to MongoDB queries\nWrote Jest unit tests that raised coverage of the orders module from 40% to 75%",
    },
  ],
  projects: [
    {
      id: uid(), name: "CampusConnect", tech: "React, Node.js, Express, MongoDB, JWT", link: "github.com/priya-sample/campusconnect",
      bullets: "Developed a club event portal with sign-up, RSVPs and email reminders, used by 450+ students\nImplemented JWT authentication and role-based access for club admins",
    },
    {
      id: uid(), name: "BudgetBuddy", tech: "React, TypeScript, Chart.js", link: "budgetbuddy-sample.vercel.app",
      bullets: "Designed a responsive expense tracker with monthly charts and CSV export\nDeployed on Vercel with GitHub Actions running lint and tests on every push",
    },
  ],
  skills: {
    languages: "JavaScript, TypeScript, Python, Java, SQL",
    frameworks: "React, Node.js, Express.js, Tailwind CSS",
    databases: "MongoDB, PostgreSQL",
    tools: "Git, GitHub, Postman, Docker, Jest",
    soft: "Teamwork, Communication, Problem Solving",
  },
  certifications: "Meta Front-End Developer Certificate (Coursera), 2025\nNPTEL Data Structures and Algorithms using Java, Elite, 2025",
  achievements: "Winner, Smart India Hackathon internal round 2025 (1st of 60 teams)\nSolved 300+ problems on LeetCode",
};

export const SKILL_ROWS: { key: keyof ResumeData["skills"]; label: string; placeholder: string }[] = [
  { key: "languages", label: "Languages", placeholder: "Python, Java, JavaScript, SQL" },
  { key: "frameworks", label: "Frameworks & libraries", placeholder: "React, Node.js, FastAPI" },
  { key: "databases", label: "Databases", placeholder: "PostgreSQL, MongoDB" },
  { key: "tools", label: "Tools & platforms", placeholder: "Git, Docker, AWS, Postman" },
  { key: "soft", label: "Soft skills", placeholder: "Teamwork, Communication" },
];

export const lines = (value: string) => value.split("\n").map((l) => l.replace(/^[\s•\-*]+/, "").trim()).filter(Boolean);
export const dateRange = (start: string, end: string) => [start, end].filter(Boolean).join(" – ");

/** Plain-text version of the resume, in the same shape the analyzer reads from a PDF. */
export function resumeToText(d: ResumeData): string {
  const out: string[] = [];
  out.push(d.name || "Your Name");
  if (d.headline) out.push(d.headline);
  out.push([d.email, d.phone, d.location, d.linkedin, d.github, d.website].filter(Boolean).join(" | "));
  if (d.summary.trim()) out.push("", "Summary", d.summary.trim());

  const edu = d.education.filter((e) => e.degree || e.school);
  if (edu.length) {
    out.push("", "Education");
    for (const e of edu) {
      out.push(`${e.degree}${e.school ? `, ${e.school}` : ""}${dateRange(e.start, e.end) ? `, ${dateRange(e.start, e.end)}` : ""}`);
      if (e.score) out.push(e.score);
    }
  }

  const skills = SKILL_ROWS.filter((r) => d.skills[r.key].trim());
  if (skills.length) {
    out.push("", "Skills");
    for (const r of skills) out.push(`${r.label}: ${d.skills[r.key].trim()}`);
  }

  const exp = d.experience.filter((e) => e.role || e.company);
  if (exp.length) {
    out.push("", "Experience");
    for (const e of exp) {
      out.push(`${e.role}${e.company ? `, ${e.company}` : ""}${e.location ? `, ${e.location}` : ""}${dateRange(e.start, e.end) ? `, ${dateRange(e.start, e.end)}` : ""}`);
      for (const b of lines(e.bullets)) out.push(`• ${b}`);
    }
  }

  const projects = d.projects.filter((p) => p.name);
  if (projects.length) {
    out.push("", "Projects");
    for (const p of projects) {
      out.push(`${p.name}${p.tech ? ` | ${p.tech}` : ""}${p.link ? ` | ${p.link}` : ""}`);
      for (const b of lines(p.bullets)) out.push(`• ${b}`);
    }
  }

  if (lines(d.certifications).length) out.push("", "Certifications", ...lines(d.certifications).map((c) => `• ${c}`));
  if (lines(d.achievements).length) out.push("", "Achievements", ...lines(d.achievements).map((c) => `• ${c}`));
  return out.join("\n");
}

/** Simple completeness checklist shown as a progress bar in the builder. */
export function completeness(d: ResumeData) {
  const checks = [
    Boolean(d.name.trim()),
    Boolean(d.email.trim() && d.phone.trim()),
    Boolean(d.linkedin.trim() || d.github.trim()),
    d.summary.trim().length >= 60,
    d.education.some((e) => e.degree && e.school),
    d.projects.filter((p) => p.name && lines(p.bullets).length).length >= 2,
    d.experience.some((e) => e.role && lines(e.bullets).length) || d.projects.filter((p) => p.name).length >= 3,
    Object.values(d.skills).filter((v) => v.trim()).length >= 3,
    Boolean(d.certifications.trim() || d.achievements.trim()),
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

const STORE = "resumeiq.builder.v1";

export function loadDraft(): { data: ResumeData; template: Template } {
  try {
    const raw = localStorage.getItem(STORE);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { data: { ...EMPTY_RESUME, ...parsed.data, skills: { ...EMPTY_RESUME.skills, ...parsed.data?.skills } }, template: parsed.template === "modern" ? "modern" : "classic" };
    }
  } catch {
    /* fall through to an empty draft */
  }
  return { data: EMPTY_RESUME, template: "classic" };
}

export function saveDraft(data: ResumeData, template: Template) {
  try {
    localStorage.setItem(STORE, JSON.stringify({ data, template }));
  } catch {
    /* storage unavailable: the draft lives only in memory */
  }
}
