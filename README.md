# ResumeIQ – AI Resume Analyzer & Career Recommendations

Upload a resume (PDF, DOCX or TXT), pick a target role or paste a job description, and get:

- an explainable resume score out of 100 (Skills 30, Projects 20, Education 15, Experience 15, Structure 10, Achievements 10)
- an ATS compatibility estimate (8 checks)
- job matching: matched / required skills × 100, plus missing skills
- prioritised improvement tips and stronger rewrites of weak bullet points
- a week-by-week career roadmap with saved progress
- a dashboard of past reports and Save-as-PDF reports
- a Resume Builder with live preview (Classic and Modern templates), PDF download and one-click scoring
- light and dark themes

Live: https://resume-analyzer.resumeiq.workers.dev

Everything runs in the browser. The resume is never uploaded; only the reports are kept in localStorage.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Build and deploy

```bash
npm run build
```

The `dist/` folder is a static site. It is hosted on Cloudflare Workers (static assets with single-page-app routing, see `wrangler.jsonc`):

```bash
npm run build
npx wrangler deploy
```

## Code map

- `src/lib/parse.ts`: file validation (extension, size, real file signature) and PDF/DOCX text extraction
- `src/lib/skills.ts`: skill taxonomy (80+ skills) and matching
- `src/lib/roles.ts`: the 8 role profiles
- `src/lib/analyze.ts`: sections, scoring, ATS checks, matching, tips, rewrites, roadmap
- `src/lib/storage.ts`: saved reports and roadmap progress
- `src/lib/builder.ts`: Resume Builder data model, plain-text export and draft storage
- `src/pages/`: Home, Analyze, Builder, Report, Dashboard, How scoring works
