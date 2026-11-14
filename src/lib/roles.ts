export interface JobRole {
  id: string;
  title: string;
  blurb: string;
  /** Skills the role expects; the match score is computed over these. */
  required: string[];
  /** Skills that strengthen an application but are not counted in the match score. */
  bonus: string[];
  /** Capstone idea used as the final step of the roadmap. */
  project: string;
}

export const ROLES: JobRole[] = [
  {
    id: "frontend",
    title: "Frontend Developer",
    blurb: "Builds the interfaces people use in the browser.",
    required: ["html", "css", "javascript", "react", "typescript", "git", "rest"],
    bonus: ["nextjs", "tailwind", "redux", "testing", "figma"],
    project: "a responsive React + TypeScript app that consumes a public REST API, with routing, loading and error states, deployed on Vercel",
  },
  {
    id: "backend",
    title: "Backend Developer",
    blurb: "Designs APIs, data models and server logic.",
    required: ["python", "sql", "postgresql", "rest", "fastapi", "auth", "git", "docker"],
    bonus: ["redis", "testing", "linux", "cicd", "systemdesign"],
    project: "a FastAPI + PostgreSQL REST API with JWT auth, tests and a Docker Compose setup, deployed with a public /docs page",
  },
  {
    id: "fullstack",
    title: "Full Stack Developer",
    blurb: "Works across the frontend, backend and database.",
    required: ["javascript", "react", "nodejs", "express", "sql", "mongodb", "rest", "git"],
    bonus: ["typescript", "docker", "auth", "nextjs", "testing"],
    project: "a full stack app with React, Node/Express and a database, including login, CRUD screens and deployment",
  },
  {
    id: "python",
    title: "Python Developer",
    blurb: "Writes Python services, scripts and automation.",
    required: ["python", "oop", "sql", "django", "rest", "git", "testing"],
    bonus: ["fastapi", "flask", "docker", "linux", "pandas"],
    project: "a Django or FastAPI service with a database, automated tests and a documented API",
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    blurb: "Turns data into reports, dashboards and decisions.",
    required: ["sql", "excel", "python", "pandas", "statistics", "dataviz", "powerbi"],
    bonus: ["tableau", "numpy", "communication"],
    project: "an end-to-end analysis of a public dataset: SQL cleaning, a Pandas notebook and a Power BI dashboard with written findings",
  },
  {
    id: "ml-engineer",
    title: "ML Engineer / Data Scientist",
    blurb: "Builds, evaluates and ships machine learning models.",
    required: ["python", "ml", "pandas", "numpy", "sklearn", "statistics", "sql", "git"],
    bonus: ["dl", "pytorch", "tensorflow", "nlp", "docker", "llm"],
    project: "a model trained on a real dataset with proper evaluation, served through a FastAPI endpoint and documented in a README",
  },
  {
    id: "devops",
    title: "DevOps / Cloud Engineer",
    blurb: "Automates builds, deployments and infrastructure.",
    required: ["linux", "bash", "docker", "kubernetes", "aws", "cicd", "git"],
    bonus: ["terraform", "python", "nginx", "networks"],
    project: "a CI/CD pipeline that tests, containerizes and deploys an app to the cloud, with infrastructure defined as code",
  },
  {
    id: "android",
    title: "Android Developer",
    blurb: "Builds native mobile apps for Android.",
    required: ["kotlin", "android", "java", "rest", "git", "oop"],
    bonus: ["firebase", "sqlite", "testing", "flutter"],
    project: "a Kotlin + Jetpack Compose app that fetches data from an API, caches it locally and is published as a signed APK",
  },
];

export const ROLE_BY_ID = new Map(ROLES.map((r) => [r.id, r]));
