export type SkillCategory =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "Cloud & DevOps"
  | "Data & AI"
  | "Mobile"
  | "Tools"
  | "CS Fundamentals"
  | "Soft Skills";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  /** Extra spellings matched in resume text (lowercase). */
  aliases?: string[];
  /** Topics to study, used by the career roadmap. */
  learn?: string;
}

export const CATEGORY_ORDER: SkillCategory[] = [
  "Languages",
  "Frontend",
  "Backend",
  "Databases",
  "Cloud & DevOps",
  "Data & AI",
  "Mobile",
  "Tools",
  "CS Fundamentals",
  "Soft Skills",
];

export const SKILLS: Skill[] = [
  // Languages
  { id: "python", name: "Python", category: "Languages", learn: "Functions, OOP, modules, exceptions, virtual environments" },
  { id: "java", name: "Java", category: "Languages", learn: "OOP, collections, exceptions, streams, Maven/Gradle basics" },
  { id: "javascript", name: "JavaScript", category: "Languages", aliases: ["js", "es6"], learn: "ES6+, closures, promises, async/await, DOM" },
  { id: "typescript", name: "TypeScript", category: "Languages", learn: "Types, interfaces, generics, narrowing, tsconfig" },
  { id: "cpp", name: "C++", category: "Languages", aliases: ["c++", "cpp"], learn: "STL, pointers, OOP, memory management" },
  { id: "csharp", name: "C#", category: "Languages", aliases: ["c#"], learn: "OOP, LINQ, async, .NET basics" },
  { id: "go", name: "Go", category: "Languages", aliases: ["golang"], learn: "Goroutines, channels, interfaces, modules" },
  { id: "rust", name: "Rust", category: "Languages", learn: "Ownership, borrowing, traits, cargo" },
  { id: "kotlin", name: "Kotlin", category: "Languages", learn: "Null safety, coroutines, data classes" },
  { id: "swift", name: "Swift", category: "Languages", learn: "Optionals, structs, protocols, SwiftUI basics" },
  { id: "php", name: "PHP", category: "Languages" },
  { id: "bash", name: "Bash / Shell", category: "Languages", aliases: ["shell scripting", "bash scripting", "shell"], learn: "Navigation, pipes, scripts, cron, permissions" },

  // Frontend
  { id: "html", name: "HTML", category: "Frontend", aliases: ["html5"], learn: "Semantic markup, forms, accessibility" },
  { id: "css", name: "CSS", category: "Frontend", aliases: ["css3"], learn: "Flexbox, grid, responsive design, media queries" },
  { id: "react", name: "React", category: "Frontend", aliases: ["react.js", "reactjs"], learn: "Components, hooks, state, routing, data fetching" },
  { id: "nextjs", name: "Next.js", category: "Frontend", aliases: ["nextjs", "next js"], learn: "App router, server components, data fetching, deployment" },
  { id: "angular", name: "Angular", category: "Frontend" },
  { id: "vue", name: "Vue.js", category: "Frontend", aliases: ["vue", "vuejs"] },
  { id: "tailwind", name: "Tailwind CSS", category: "Frontend", aliases: ["tailwind", "tailwindcss"], learn: "Utility classes, responsive variants, theming" },
  { id: "redux", name: "Redux", category: "Frontend", aliases: ["redux toolkit"], learn: "Store, slices, selectors, async thunks" },
  { id: "bootstrap", name: "Bootstrap", category: "Frontend" },

  // Backend
  { id: "nodejs", name: "Node.js", category: "Backend", aliases: ["node.js", "nodejs", "node js"], learn: "Modules, event loop, npm, file system, HTTP" },
  { id: "express", name: "Express.js", category: "Backend", aliases: ["express", "expressjs", "express.js"], learn: "Routing, middleware, error handling, validation" },
  { id: "fastapi", name: "FastAPI", category: "Backend", learn: "Routes, Pydantic models, dependencies, auth" },
  { id: "django", name: "Django", category: "Backend", learn: "Models, views, ORM, admin, Django REST Framework" },
  { id: "flask", name: "Flask", category: "Backend", learn: "Routes, blueprints, templates, extensions" },
  { id: "spring", name: "Spring Boot", category: "Backend", aliases: ["spring boot", "springboot", "spring framework"], learn: "Controllers, JPA, dependency injection, security" },
  { id: "rest", name: "REST APIs", category: "Backend", aliases: ["rest api", "rest apis", "restful", "restful api", "restful apis"], learn: "HTTP methods, status codes, resource design, versioning" },
  { id: "graphql", name: "GraphQL", category: "Backend" },
  { id: "auth", name: "Authentication (JWT/OAuth)", category: "Backend", aliases: ["jwt", "oauth", "authentication"], learn: "Password hashing, JWT, sessions, OAuth flows" },
  { id: "microservices", name: "Microservices", category: "Backend", aliases: ["microservice"], learn: "Service boundaries, messaging, API gateways" },

  // Databases
  { id: "sql", name: "SQL", category: "Databases", learn: "SELECT, JOINs, GROUP BY, subqueries, indexes" },
  { id: "postgresql", name: "PostgreSQL", category: "Databases", aliases: ["postgres", "postgresql"], learn: "Schema design, constraints, indexes, transactions" },
  { id: "mysql", name: "MySQL", category: "Databases" },
  { id: "mongodb", name: "MongoDB", category: "Databases", aliases: ["mongo", "mongoose"], learn: "Documents, queries, aggregation, indexing" },
  { id: "redis", name: "Redis", category: "Databases", learn: "Caching, TTLs, data structures, pub/sub" },
  { id: "firebase", name: "Firebase", category: "Databases", aliases: ["firestore"] },
  { id: "sqlite", name: "SQLite", category: "Databases" },

  // Cloud & DevOps
  { id: "docker", name: "Docker", category: "Cloud & DevOps", learn: "Images, containers, Dockerfile, Docker Compose" },
  { id: "kubernetes", name: "Kubernetes", category: "Cloud & DevOps", aliases: ["k8s"], learn: "Pods, deployments, services, kubectl" },
  { id: "aws", name: "AWS", category: "Cloud & DevOps", aliases: ["amazon web services", "ec2", "s3"], learn: "EC2, S3, IAM, Lambda, RDS basics" },
  { id: "azure", name: "Azure", category: "Cloud & DevOps", aliases: ["microsoft azure"] },
  { id: "gcp", name: "Google Cloud", category: "Cloud & DevOps", aliases: ["gcp", "google cloud platform"] },
  { id: "cicd", name: "CI/CD", category: "Cloud & DevOps", aliases: ["ci/cd", "github actions", "jenkins", "continuous integration"], learn: "Pipelines, automated tests, GitHub Actions, deploy steps" },
  { id: "linux", name: "Linux", category: "Cloud & DevOps", aliases: ["ubuntu"], learn: "File system, processes, permissions, package managers, SSH" },
  { id: "terraform", name: "Terraform", category: "Cloud & DevOps", learn: "Providers, resources, state, modules" },
  { id: "nginx", name: "Nginx", category: "Cloud & DevOps" },

  // Data & AI
  { id: "ml", name: "Machine Learning", category: "Data & AI", aliases: ["machine learning", "ml"], learn: "Regression, classification, train/test split, evaluation metrics" },
  { id: "dl", name: "Deep Learning", category: "Data & AI", aliases: ["deep learning", "neural networks", "neural network"], learn: "Neural networks, CNNs, RNNs, training loops" },
  { id: "nlp", name: "NLP", category: "Data & AI", aliases: ["natural language processing", "spacy", "nltk"], learn: "Tokenization, embeddings, text classification, spaCy" },
  { id: "pandas", name: "Pandas", category: "Data & AI", learn: "DataFrames, cleaning, groupby, merging" },
  { id: "numpy", name: "NumPy", category: "Data & AI", learn: "Arrays, broadcasting, vectorized operations" },
  { id: "sklearn", name: "Scikit-learn", category: "Data & AI", aliases: ["scikit-learn", "sklearn", "scikit learn"], learn: "Pipelines, models, cross-validation, metrics" },
  { id: "tensorflow", name: "TensorFlow", category: "Data & AI", aliases: ["keras"] },
  { id: "pytorch", name: "PyTorch", category: "Data & AI", learn: "Tensors, autograd, nn.Module, training loops" },
  { id: "llm", name: "LLMs / Generative AI", category: "Data & AI", aliases: ["llm", "llms", "generative ai", "genai", "langchain", "rag", "prompt engineering", "openai"], learn: "Prompting, embeddings, RAG, evaluation, API usage" },
  { id: "cv", name: "Computer Vision", category: "Data & AI", aliases: ["computer vision", "opencv"] },
  { id: "statistics", name: "Statistics", category: "Data & AI", aliases: ["statistical analysis", "probability"], learn: "Distributions, hypothesis testing, correlation, regression" },
  { id: "excel", name: "Excel", category: "Data & AI", aliases: ["ms excel", "microsoft excel", "spreadsheets"], learn: "Formulas, pivot tables, lookups, charts" },
  { id: "powerbi", name: "Power BI", category: "Data & AI", aliases: ["power bi", "powerbi"], learn: "Data models, DAX basics, dashboards" },
  { id: "tableau", name: "Tableau", category: "Data & AI", learn: "Connecting data, calculated fields, dashboards" },
  { id: "dataviz", name: "Data Visualization", category: "Data & AI", aliases: ["data visualization", "matplotlib", "seaborn", "plotly"], learn: "Choosing charts, matplotlib/seaborn, storytelling with data" },

  // Mobile
  { id: "android", name: "Android", category: "Mobile", aliases: ["android studio", "android development"], learn: "Activities, Jetpack Compose, ViewModel, Room" },
  { id: "flutter", name: "Flutter", category: "Mobile", aliases: ["dart"], learn: "Widgets, state management, navigation" },
  { id: "reactnative", name: "React Native", category: "Mobile", aliases: ["react native"] },

  // Tools
  { id: "git", name: "Git", category: "Tools", learn: "Commits, branches, merging, rebasing, pull requests" },
  { id: "github", name: "GitHub", category: "Tools", learn: "Repositories, pull requests, issues, READMEs" },
  { id: "postman", name: "Postman", category: "Tools" },
  { id: "jira", name: "Jira", category: "Tools" },
  { id: "figma", name: "Figma", category: "Tools" },
  { id: "testing", name: "Testing", category: "Tools", aliases: ["unit testing", "pytest", "jest", "junit", "selenium", "playwright", "test cases"], learn: "Unit tests, integration tests, mocking, coverage" },
  { id: "agile", name: "Agile / Scrum", category: "Tools", aliases: ["agile", "scrum"] },

  // CS fundamentals
  { id: "dsa", name: "Data Structures & Algorithms", category: "CS Fundamentals", aliases: ["data structures", "algorithms", "dsa", "leetcode", "competitive programming"], learn: "Arrays, hashing, trees, graphs, DP, complexity" },
  { id: "oop", name: "OOP", category: "CS Fundamentals", aliases: ["object oriented programming", "object-oriented programming", "oops"], learn: "Encapsulation, inheritance, polymorphism, SOLID" },
  { id: "dbms", name: "DBMS", category: "CS Fundamentals", aliases: ["database management"], learn: "Normalization, transactions, ACID, indexing" },
  { id: "os", name: "Operating Systems", category: "CS Fundamentals", aliases: ["operating systems", "operating system"] },
  { id: "networks", name: "Computer Networks", category: "CS Fundamentals", aliases: ["computer networks", "networking", "tcp/ip"], learn: "OSI/TCP-IP, HTTP, DNS, sockets" },
  { id: "systemdesign", name: "System Design", category: "CS Fundamentals", aliases: ["system design"], learn: "Scalability, caching, load balancing, databases at scale" },

  // Soft skills
  { id: "communication", name: "Communication", category: "Soft Skills", aliases: ["communication skills", "presentation"] },
  { id: "teamwork", name: "Teamwork", category: "Soft Skills", aliases: ["team work", "collaboration", "team player"] },
  { id: "leadership", name: "Leadership", category: "Soft Skills", aliases: ["led a team", "team lead"] },
  { id: "problemsolving", name: "Problem Solving", category: "Soft Skills", aliases: ["problem solving", "problem-solving", "analytical thinking"] },
  { id: "timemanagement", name: "Time Management", category: "Soft Skills", aliases: ["time management"] },
];

export const SKILL_BY_ID = new Map(SKILLS.map((s) => [s.id, s]));

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** One regex per skill; boundaries keep "Java" from matching "JavaScript" and "SQL" from matching "MySQL". */
const SKILL_PATTERNS: { id: string; re: RegExp }[] = SKILLS.map((skill) => {
  const variants = [skill.name.toLowerCase(), ...(skill.aliases ?? [])];
  const body = [...new Set(variants)].map(escapeRegex).join("|");
  return { id: skill.id, re: new RegExp(`(?<![a-z0-9])(?:${body})(?![a-z0-9+#])`, "i") };
});

/** Returns the ids of every known skill mentioned in the text. */
export function extractSkills(text: string): string[] {
  const normalized = text.toLowerCase().replace(/\s+/g, " ");
  return SKILL_PATTERNS.filter((p) => p.re.test(normalized)).map((p) => p.id);
}
