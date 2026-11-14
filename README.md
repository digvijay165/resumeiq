<a href="https://resume-analyzer.resumeiq.workers.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/banner-dark.svg" />
    <img src="./docs/banner-light.svg" alt="ResumeIQ. Build, check and level up your resume. Explainable score, ATS checks, job matching and a learning roadmap, all in your browser." width="100%" />
  </picture>
</a>

<p align="center">
  <a href="https://resume-analyzer.resumeiq.workers.dev"><img src="https://img.shields.io/badge/Live_demo-resumeiq.workers.dev-6d4dff?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Live demo" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Cloudflare-Workers-f38020?style=flat-square&logo=cloudflare&logoColor=white" alt="Cloudflare Workers" />
  <img src="https://img.shields.io/badge/privacy-100%25_in_browser-12804a?style=flat-square" alt="Privacy: runs 100% in the browser" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-5f5d7a?style=flat-square" alt="MIT license" /></a>
</p>

<p align="center">
  <b>Upload a resume, pick a target role, and see exactly why it scores what it does.</b><br/>
  Or build one from scratch and score it in one click. No sign-up, no server, no upload.
</p>

<br/>

<a href="https://resume-analyzer.resumeiq.workers.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshots/report-dark.webp" />
    <img src="./docs/screenshots/report-light.webp" alt="An analysis report: resume score 89 out of 100, ATS compatibility 94%, job match 50%, a score breakdown by category and the eight ATS checks." width="100%" />
  </picture>
</a>

## ✨ Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>📊 Explainable resume score</h4>
      A score out of 100 across six weighted categories. Every point links back to a check you can read, so you know what to fix.
    </td>
    <td width="50%" valign="top">
      <h4>🤖 ATS compatibility</h4>
      Eight checks that applicant tracking systems care about: machine-readable text, file format, section headings, contact details, keyword coverage, special characters, layout and length.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h4>🎯 Job matching</h4>
      Pick one of 8 role profiles or paste a real job description. See matched and missing skills from a taxonomy of 80+ skills.
    </td>
    <td valign="top">
      <h4>✍️ Stronger bullet points</h4>
      Prioritised improvement tips and suggested rewrites for weak, vague bullet points.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h4>🗺️ Career roadmap</h4>
      A week-by-week learning plan for your skill gaps, with progress saved as you tick items off.
    </td>
    <td valign="top">
      <h4>🧱 Resume Builder</h4>
      Fill in the sections, watch a live preview in a Classic or Modern template, download a PDF, and score it in one click.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h4>📁 Dashboard</h4>
      Every report you run is kept in this browser, with averages and your best score. Save any report as a PDF.
    </td>
    <td valign="top">
      <h4>🌗 Light and dark themes</h4>
      Follows your system setting, with a toggle that remembers your choice.
    </td>
  </tr>
</table>

## 🖼️ Screenshots

<table>
  <tr>
    <td width="50%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshots/home-dark.webp" />
        <img src="./docs/screenshots/home-light.webp" alt="ResumeIQ home page: 'Build, check and level up your resume', with an example report card." width="100%" />
      </picture>
      <p align="center"><sub><b>Home</b></sub></p>
    </td>
    <td width="50%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="./docs/screenshots/builder-dark.webp" />
        <img src="./docs/screenshots/builder-light.webp" alt="Resume Builder: a form on the left and a live resume preview on the right." width="100%" />
      </picture>
      <p align="center"><sub><b>Resume Builder</b> with live preview</sub></p>
    </td>
  </tr>
</table>

<sub>Screenshots follow your GitHub theme. The resumes shown are fictional samples built into the app.</sub>

## 🧮 How scoring works

ResumeIQ uses transparent rules, not a black box. The same resume always gets the same score, and the report shows every check behind it.

| Category | Weight | What it looks at |
| --- | ---: | --- |
| Skills relevance | **30** | Skills matched to the target role, 8+ technical skills, a dedicated Skills section |
| Projects | **20** | A Projects section, 2+ projects, technologies named, GitHub or demo links, a measurable result |
| Education | **15** | An Education section, degree, CGPA or percentage, graduation years |
| Experience | **15** | An Experience or Internship section, action-verb bullets, measurable impact |
| Resume structure | **10** | Email, phone, LinkedIn or GitHub, standard headings, 250–900 words |
| Achievements & certifications | **10** | Certifications or courses; awards, hackathons, rankings or leadership |

**Job match** = matched skills ÷ required skills × 100.
**ATS compatibility** = share of the 8 ATS checks passed.

Target roles: Frontend · Backend · Full Stack · Python · Data Analyst · ML Engineer / Data Scientist · DevOps / Cloud · Android.

> Scores are an explainable estimate to help you improve a resume, not a prediction of hiring outcomes.

## 🔒 Privacy

- Your resume is parsed **in your browser** with pdf.js and mammoth. The file is never uploaded.
- Only the reports (scores and findings) are kept, in your browser's `localStorage`. Clear them any time from the Dashboard.
- Uploads are checked for extension, size (5 MB max) and real file signature before parsing.
- No accounts, no analytics, no API keys.

## 🛠️ Tech stack

| Layer | Tools |
| --- | --- |
| UI | React 19, React Router 7, lucide-react icons, hand-written CSS with light/dark tokens |
| Language | TypeScript (strict) |
| Parsing | pdfjs-dist (PDF), mammoth (DOCX), plain text |
| Build | Vite 8, oxlint |
| Hosting | Cloudflare Workers static assets with SPA routing |

## 🚀 Run locally

Requires Node.js 20.19+ or 22.12+ (Vite 8).

```bash
git clone https://github.com/digvijay165/resumeiq.git
cd resumeiq
npm install
npm run dev
```

Open http://localhost:5173. Use **No resume handy? Use a sample** on the Analyze page to see a full report without uploading anything.

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Type-check and build the static site into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with oxlint |

## ☁️ Deploy

`dist/` is a plain static site, so any static host works. This repo deploys to Cloudflare Workers (static assets with single-page-app routing, configured in `wrangler.jsonc`):

```bash
npm run build
npx wrangler deploy
```

## 🗂️ Project structure

```
src/
├── lib/
│   ├── parse.ts       file validation and PDF / DOCX text extraction
│   ├── skills.ts      skill taxonomy (80+ skills) and matching
│   ├── roles.ts       the 8 role profiles
│   ├── analyze.ts     sections, scoring, ATS checks, matching, tips, rewrites, roadmap
│   ├── builder.ts     Resume Builder data model, plain-text export, draft storage
│   ├── storage.ts     saved reports and roadmap progress
│   └── sample.ts      the fictional sample resume
├── pages/             Home, Analyze, Builder, Report, Dashboard, Method (how scoring works)
└── components/        Layout, ResumePreview, ScoreRing, ThemeToggle
```

## 📄 License

[MIT](./LICENSE). Use it, fork it, learn from it.

---

<p align="center">
  Built by <a href="https://github.com/digvijay165">Digvijay Singh</a> ·
  <a href="https://digvijay165.github.io/portfolio/">Portfolio</a> ·
  <a href="https://resume-analyzer.resumeiq.workers.dev">Try ResumeIQ</a>
</p>
