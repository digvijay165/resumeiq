import { extractSkills, SKILL_BY_ID } from "./skills";
import { ROLE_BY_ID } from "./roles";
import type { ParsedResume } from "./parse";

/* ---------- Types ---------- */

export interface Check {
  label: string;
  passed: boolean;
  points: number;
  max: number;
}

export interface CategoryScore {
  key: "skills" | "projects" | "education" | "experience" | "structure" | "achievements";
  label: string;
  weight: number;
  /** 0–100 within the category. */
  score: number;
  checks: Check[];
}

export type AtsStatus = "pass" | "warn" | "fail";
export interface AtsCheck {
  label: string;
  status: AtsStatus;
  detail: string;
}

export type Target =
  | { kind: "role"; roleId: string }
  | { kind: "custom"; title: string; description: string }
  | { kind: "general" };

export interface MatchResult {
  title: string;
  required: string[];
  matched: string[];
  missing: string[];
  bonusMissing: string[];
  score: number;
}

export interface Suggestion {
  priority: "high" | "medium" | "low";
  title: string;
  detail: string;
}

export interface Rewrite {
  original: string;
  suggestion: string;
}

export interface RoadmapItem {
  id: string;
  label: string;
  detail: string;
}
export interface RoadmapWeek {
  week: string;
  title: string;
  items: RoadmapItem[];
}

export interface Report {
  id: string;
  createdAt: string;
  fileName: string;
  format: ParsedResume["format"];
  pages: number | null;
  words: number;
  candidateName: string | null;
  contact: { email: boolean; phone: boolean; linkedin: boolean; github: boolean };
  sections: string[];
  skills: string[];
  total: number;
  categories: CategoryScore[];
  ats: { score: number; checks: AtsCheck[] };
  match: MatchResult | null;
  suggestions: Suggestion[];
  rewrites: Rewrite[];
  roadmap: RoadmapWeek[];
}

/* ---------- Text helpers ---------- */

const SECTION_PATTERNS: Record<string, RegExp> = {
  Summary: /^(professional )?(summary|profile|objective|career objective|about me)$/,
  Education: /^(education|educational (background|qualifications?|details)|academic (background|details|qualifications?)|academics|qualifications?)$/,
  Experience: /^((work|professional|relevant) )?(experience|internships?|employment( history)?|work history)$/,
  Projects: /^((academic|personal|key|technical) )?projects?$/,
  Skills: /^((technical|key|core) )?(skills|skill set|technologies|tech stack|competencies)( & tools| and tools)?$/,
  Certifications: /^(certifications?|certificates?|courses|licenses? & certifications?|online courses)$/,
  Achievements: /^(achievements?|awards?( & achievements?)?|honou?rs|accomplishments|extra[- ]?curricular( activities)?|positions? of responsibility)$/,
};

const ACTION_VERBS = [
  "built", "developed", "designed", "implemented", "created", "led", "managed", "improved", "optimized",
  "optimised", "reduced", "increased", "automated", "deployed", "launched", "analyzed", "analysed",
  "engineered", "integrated", "migrated", "architected", "achieved", "delivered", "trained", "mentored",
  "organized", "organised", "researched", "tested", "streamlined", "programmed", "established", "coordinated",
];

const WEAK_PHRASES: [RegExp, string][] = [
  [/\bresponsible for\b/i, "Owned"],
  [/\bworked on\b/i, "Built"],
  [/\bhelped (with|in|to)?\b/i, "Contributed to"],
  [/\binvolved in\b/i, "Contributed to"],
  [/\bduties included\b/i, "Delivered"],
  [/\bparticipated in\b/i, "Took part in"],
];

const QUANTIFIED = /\d+(\.\d+)?\s?%|\b\d+(\.\d+)?\s?(x|k|m)\b|\b\d+\+|\b\d{2,}\s+(users|students|members|customers|clients|requests|downloads|people|participants|visitors|records|images|hours|teams|lines)\b|₹\s?\d|\$\s?\d/i;
const DEGREE = /\b(b\.?\s?tech|b\.?\s?e\.?(?=\s|$)|bachelor|m\.?\s?tech|master|b\.?\s?sc|m\.?\s?sc|bca|mca|b\.?\s?com|mba|ph\.?\s?d|diploma|12th|10th|class (x|xii)|hsc|ssc|cbse|intermediate)/i;
const GRADE = /\b(cgpa|gpa|sgpa|cpi|percentage)\b|\d{1,2}(\.\d+)?\s?%|\b\d\.\d{1,2}\s?\/\s?10\b/i;
const YEAR = /\b(19|20)\d{2}\b/;
const EMAIL = /[\w.+-]+@[\w-]+\.[\w.]+/;
const PHONE_CANDIDATE = /\+?\(?\d[\d\s().-]{7,18}\d/g;

/** True when some run of digits/spaces/dashes holds 10–13 digits (e.g. +91 98765 43210). */
function hasPhone(text: string) {
  return (text.match(PHONE_CANDIDATE) ?? []).some((m) => {
    const digits = m.replace(/\D/g, "").length;
    return digits >= 10 && digits <= 13 && !/^(19|20)\d{2}\s*[-–]\s*(19|20)\d{2}$/.test(m.trim());
  });
}

function linesOf(text: string) {
  return text.split(/\r?\n/).map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean);
}

function headingOf(line: string): string | null {
  if (line.length > 45) return null;
  const norm = line.toLowerCase().replace(/[^a-z&\- ]/g, "").replace(/\s+/g, " ").trim();
  for (const [name, re] of Object.entries(SECTION_PATTERNS)) if (re.test(norm)) return name;
  return null;
}

function splitSections(lines: string[]) {
  const sections: Record<string, string[]> = {};
  let current = "_header";
  sections[current] = [];
  for (const line of lines) {
    const heading = headingOf(line);
    if (heading) {
      current = heading;
      sections[current] ??= [];
    } else {
      sections[current].push(line);
    }
  }
  return sections;
}

function stripBullet(line: string) {
  return line.replace(/^[\s•●▪◦‣\-–*·>]+/, "").trim();
}

function startsWithActionVerb(line: string) {
  const first = stripBullet(line).split(" ")[0]?.toLowerCase().replace(/[^a-z]/g, "") ?? "";
  return ACTION_VERBS.includes(first);
}

function guessName(header: string[]) {
  for (const line of header.slice(0, 4)) {
    if (EMAIL.test(line) || /\d/.test(line)) continue;
    const words = line.split(" ");
    if (words.length >= 2 && words.length <= 4 && words.every((w) => /^[A-Za-z][A-Za-z.'-]*$/.test(w))) {
      return words.map((w) => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(" ");
    }
  }
  return null;
}

function category(key: CategoryScore["key"], label: string, weight: number, checks: Check[]): CategoryScore {
  const max = checks.reduce((s, c) => s + c.max, 0);
  const got = checks.reduce((s, c) => s + (c.passed ? c.points : 0), 0);
  return { key, label, weight, checks, score: max ? Math.round((got / max) * 100) : 0 };
}

function check(label: string, passed: boolean, max: number, points = max): Check {
  return { label, passed, points: passed ? points : 0, max };
}

const skillName = (id: string) => SKILL_BY_ID.get(id)?.name ?? id;

/* ---------- Job matching ---------- */

export function resolveTarget(target: Target): { title: string; required: string[]; bonus: string[]; project: string } | null {
  if (target.kind === "general") return null;
  if (target.kind === "role") {
    const role = ROLE_BY_ID.get(target.roleId);
    if (!role) return null;
    return { title: role.title, required: role.required, bonus: role.bonus, project: role.project };
  }
  return {
    title: target.title.trim() || "Custom job description",
    required: extractSkills(target.description),
    bonus: [],
    project: "a portfolio project that uses the core skills listed in this job description",
  };
}

/** Match = matched required skills / total required skills × 100. */
export function matchSkills(resumeSkills: string[], required: string[]) {
  const have = new Set(resumeSkills);
  const matched = required.filter((s) => have.has(s));
  const missing = required.filter((s) => !have.has(s));
  const score = required.length ? Math.round((matched.length / required.length) * 100) : 0;
  return { matched, missing, score };
}

/* ---------- Main analysis ---------- */

export function analyzeResume(parsed: ParsedResume, fileName: string, target: Target): Report {
  const text = parsed.text;
  const lines = linesOf(text);
  const words = text.split(/\s+/).filter(Boolean).length;
  const sections = splitSections(lines);
  const found = Object.keys(sections).filter((k) => k !== "_header");
  const has = (name: string) => found.includes(name) && sections[name].length > 0;

  const skills = extractSkills(text);
  const techSkills = skills.filter((id) => SKILL_BY_ID.get(id)?.category !== "Soft Skills");
  const techCategories = new Set(techSkills.map((id) => SKILL_BY_ID.get(id)!.category));

  const contact = {
    email: EMAIL.test(text),
    phone: hasPhone(text.replace(EMAIL, " ")),
    linkedin: /linkedin\.com|linkedin/i.test(text),
    github: /github\.com/i.test(text),
  };

  const goal = resolveTarget(target);
  const match: MatchResult | null = goal
    ? (() => {
        const m = matchSkills(skills, goal.required);
        const have = new Set(skills);
        return { title: goal.title, required: goal.required, ...m, bonusMissing: goal.bonus.filter((b) => !have.has(b)) };
      })()
    : null;

  const bodyLines = lines.filter((l) => !headingOf(l));
  const actionLines = bodyLines.filter(startsWithActionVerb);
  const quantLines = bodyLines.filter((l) => QUANTIFIED.test(l));
  const projectLines = sections.Projects ?? [];
  const projectText = projectLines.join(" ");
  const expLines = sections.Experience ?? [];
  const eduText = (sections.Education ?? []).join(" ") || text;

  /* --- Six weighted categories (30/20/15/15/10/10) --- */
  const skillsCat = category("skills", "Skills relevance", 30, match
    ? [
        check(`Matches ${match.matched.length} of ${match.required.length} skills for ${match.title}`, match.score > 0, 60, Math.round((match.score / 100) * 60)),
        check("Lists 8 or more technical skills", techSkills.length >= 8, 25),
        check("Has a dedicated Skills section", has("Skills"), 15),
      ]
    : [
        check("Lists 8 or more technical skills", techSkills.length >= 8, 40),
        check("Skills span 3 or more areas (e.g. languages, databases, tools)", techCategories.size >= 3, 30),
        check("Has a dedicated Skills section", has("Skills"), 30),
      ]);
  // Partial credit: if the match check passed, points already scale with the match score.
  if (match) skillsCat.score = Math.round((skillsCat.checks.reduce((s, c) => s + c.points, 0) / 100) * 100);

  const projectEntries = projectLines.filter((l) => !startsWithActionVerb(l) && l.length < 90).length;
  const projectsCat = category("projects", "Projects", 20, [
    check("Has a Projects section", has("Projects"), 35),
    check("Describes 2 or more projects", projectLines.length >= 4 || projectEntries >= 2, 20),
    check("Names the technologies used in projects", extractSkills(projectText).length >= 2, 15),
    check("Links to GitHub or a live demo", /github\.com|https?:\/\/|vercel\.app|netlify\.app/i.test(projectText) || contact.github, 15),
    check("Shows a measurable result in a project", projectLines.some((l) => QUANTIFIED.test(l)), 15),
  ]);

  const educationCat = category("education", "Education", 15, [
    check("Has an Education section", has("Education"), 45),
    check("States a degree or qualification", DEGREE.test(eduText), 25),
    check("Includes CGPA or percentage", GRADE.test(eduText), 15),
    check("Includes graduation year(s)", YEAR.test(eduText), 15),
  ]);

  const experienceCat = category("experience", "Experience", 15, [
    check("Has an Experience or Internship section", has("Experience"), 45),
    check("Bullet points start with action verbs (3+)", actionLines.length >= 3, 30),
    check("Experience includes measurable impact", expLines.some((l) => QUANTIFIED.test(l)), 25),
  ]);

  const standardSections = ["Education", "Experience", "Projects", "Skills"].filter(has).length;
  const structureCat = category("structure", "Resume structure", 10, [
    check("Email address included", contact.email, 20),
    check("Phone number included", contact.phone, 15),
    check("LinkedIn or GitHub profile included", contact.linkedin || contact.github, 15),
    check(`Uses standard section headings (${standardSections}/4 found)`, standardSections >= 3, 25),
    check(`Length is 250–900 words (${words} words)`, words >= 250 && words <= 900, 25),
  ]);

  const achievementsCat = category("achievements", "Achievements & certifications", 10, [
    check("Lists certifications or courses", has("Certifications") || /\bcertif(ied|icate|ication)\b/i.test(text), 50),
    check("Mentions awards, hackathons, rankings or leadership", has("Achievements") || /\b(winner|won|rank(ed)?|award|hackathon|finalist|scholarship|topper|1st|first place|secured)\b/i.test(text), 50),
  ]);

  const categories = [skillsCat, projectsCat, educationCat, experienceCat, structureCat, achievementsCat];
  const total = Math.round(categories.reduce((s, c) => s + (c.score / 100) * c.weight, 0));

  /* --- ATS compatibility estimate --- */
  const oddGlyphs = (text.match(/[-�]/g) ?? []).length;
  const shortLineRatio = lines.length ? lines.filter((l) => l.split(" ").length <= 2).length / lines.length : 0;
  const atsChecks: AtsCheck[] = [
    words >= 150
      ? { label: "Text is machine-readable", status: "pass", detail: `${words} words were extracted from the file.` }
      : { label: "Text is machine-readable", status: "fail", detail: "Very little text could be extracted. If this is a scanned image, export the resume as a text-based PDF." },
    { label: "File format", status: "pass", detail: `${parsed.format} is widely accepted by applicant tracking systems.` },
    standardSections >= 3
      ? { label: "Standard section headings", status: "pass", detail: `Found: ${found.join(", ")}.` }
      : { label: "Standard section headings", status: standardSections >= 2 ? "warn" : "fail", detail: "Use plain headings such as Education, Experience, Projects and Skills so parsers can find each part." },
    contact.email && contact.phone
      ? { label: "Contact details", status: "pass", detail: "Email and phone number were both detected." }
      : { label: "Contact details", status: "fail", detail: `Missing ${[!contact.email && "email", !contact.phone && "phone number"].filter(Boolean).join(" and ")}. Put contact details as plain text at the top.` },
    match
      ? match.score >= 60
        ? { label: "Keyword coverage", status: "pass", detail: `${match.score}% of the ${match.title} keywords appear in the resume.` }
        : { label: "Keyword coverage", status: match.score >= 35 ? "warn" : "fail", detail: `Only ${match.score}% of the ${match.title} keywords appear. Add the ones you genuinely have.` }
      : { label: "Keyword coverage", status: "warn", detail: "Pick a target role or paste a job description to check keywords." },
    oddGlyphs <= 3
      ? { label: "Special characters and icons", status: "pass", detail: "No icon fonts or unreadable symbols detected." }
      : { label: "Special characters and icons", status: "warn", detail: `${oddGlyphs} unreadable symbols found, usually from icon fonts. Replace icons with plain text labels.` },
    shortLineRatio <= 0.45
      ? { label: "Layout", status: "pass", detail: "Text reads in a single, linear flow." }
      : { label: "Layout", status: "warn", detail: "Many fragmented lines were found, which can mean tables or multiple columns. A single-column layout parses most reliably." },
    (parsed.pages ?? 1) <= 2 && words <= 1000
      ? { label: "Length", status: "pass", detail: parsed.pages ? `${parsed.pages} page${parsed.pages > 1 ? "s" : ""}.` : "Length is reasonable." }
      : { label: "Length", status: "warn", detail: "Keep a student or early-career resume to 1–2 pages." },
  ];
  const atsScore = Math.round(
    (atsChecks.reduce((s, c) => s + (c.status === "pass" ? 1 : c.status === "warn" ? 0.5 : 0), 0) / atsChecks.length) * 100,
  );

  /* --- Suggestions (rule-based, never invents content) --- */
  const suggestions: Suggestion[] = [];
  const add = (priority: Suggestion["priority"], title: string, detail: string) => suggestions.push({ priority, title, detail });

  if (!contact.email || !contact.phone) add("high", "Add complete contact details", "Recruiters and ATS software look for an email and phone number at the top of the page.");
  if (match && match.missing.length) add("high", `Cover the ${match.title} keywords you actually have`, `Missing: ${match.missing.map(skillName).join(", ")}. Only add skills you can talk about in an interview; learn the rest using the roadmap below.`);
  if (!has("Projects")) add("high", "Add a Projects section", "For students, projects are the strongest proof of skill. List 2–3 with the tech stack, your role and a link.");
  if (quantLines.length < 2) add("high", "Quantify your impact", "Add numbers where they are true: users served, time saved, accuracy reached, team size, rank achieved.");
  if (actionLines.length < 3) add("medium", "Start bullet points with action verbs", "Begin lines with verbs like Built, Designed, Implemented, Optimized or Led instead of descriptions of duties.");
  if (!contact.github) add("medium", "Link your GitHub", "A GitHub profile with READMEs lets reviewers verify your projects.");
  if (!contact.linkedin) add("low", "Add your LinkedIn profile", "Include a short custom LinkedIn URL in the header.");
  if (!has("Skills")) add("medium", "Add a dedicated Skills section", "Group skills by type (Languages, Frameworks, Databases, Tools) so they are easy to scan.");
  if (!has("Summary")) add("low", "Consider a 2-line summary", "State your degree, year, focus area and the role you're targeting. Keep it factual.");
  if (!GRADE.test(eduText)) add("low", "Include your CGPA or percentage", "Many campus recruiters filter on academic scores.");
  if (words < 250) add("medium", "Add more detail", `The resume has ${words} words. Expand project and experience descriptions to 2–3 bullets each.`);
  if (words > 900) add("medium", "Tighten the resume", `The resume has ${words} words. Remove older or less relevant items to fit 1–2 pages.`);
  if (!has("Certifications") && !/\bcertif/i.test(text)) add("low", "Add relevant certifications", "Courses from NPTEL, Coursera or cloud providers show initiative when they relate to your target role.");
  if (oddGlyphs > 3) add("medium", "Replace icons with text", "Icon fonts often turn into unreadable symbols when an ATS extracts the text.");
  const order = { high: 0, medium: 1, low: 2 };
  suggestions.sort((a, b) => order[a.priority] - order[b.priority]);

  /* --- Bullet rewrites: templates built from the user's own lines --- */
  const rewrites: Rewrite[] = [];
  for (const line of bodyLines) {
    if (rewrites.length >= 4) break;
    const clean = stripBullet(line);
    const weak = WEAK_PHRASES.find(([re]) => re.test(clean));
    if (!weak || clean.length < 12) continue;
    const rest = clean.replace(/^.*?\b(responsible for|worked on|helped( with| in| to)?|involved in|duties included|participated in)\b\s*/i, "").replace(/[.;]+$/, "");
    if (!rest) continue;
    const hasNumber = QUANTIFIED.test(clean);
    rewrites.push({
      original: clean,
      suggestion: `${weak[1]} ${rest} using [tools/technologies]${hasNumber ? "" : ", [measurable result, e.g. used by N people or X% faster]"}.`,
    });
  }

  /* --- Career roadmap from missing skills --- */
  const roadmap: RoadmapWeek[] = [];
  if (goal && match) {
    const queue = [...match.missing, ...match.bonusMissing.slice(0, Math.max(0, 4 - match.missing.length))];
    for (let i = 0; i < queue.length && roadmap.length < 5; i += 2) {
      const chunk = queue.slice(i, i + 2);
      roadmap.push({
        week: `Week ${roadmap.length + 1}`,
        title: chunk.map(skillName).join(" + "),
        items: chunk.map((id) => ({
          id,
          label: skillName(id),
          detail: SKILL_BY_ID.get(id)?.learn ?? "Core concepts, then a small hands-on exercise",
        })),
      });
    }
    const n = roadmap.length;
    roadmap.push({
      week: n ? `Weeks ${n + 1}–${n + 2}` : "Weeks 1–2",
      title: "Build and deploy a portfolio project",
      items: [
        { id: "project", label: "Capstone project", detail: `Build ${goal.project}.` },
        { id: "resume-update", label: "Update this resume", detail: "Add the project and any skills you have now practised, then re-run the analysis." },
      ],
    });
  }

  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    fileName,
    format: parsed.format,
    pages: parsed.pages,
    words,
    candidateName: guessName(sections._header.length ? sections._header : lines),
    contact,
    sections: found,
    skills,
    total,
    categories,
    ats: { score: atsScore, checks: atsChecks },
    match,
    suggestions,
    rewrites,
    roadmap,
  };
}
