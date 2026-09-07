// 🏷️ Skill Categories Dictionary
export const SKILL_MAP: Record<
  string,
  "Programming Languages" | "Frontend & UI" | "Backend & APIs" | "Databases & DevOps"
> = {
  // Languages
  javascript: "Programming Languages",
  typescript: "Programming Languages",
  python: "Programming Languages",
  java: "Programming Languages",
  "c++": "Programming Languages",
  "c#": "Programming Languages",
  go: "Programming Languages",
  golang: "Programming Languages",
  php: "Programming Languages",
  ruby: "Programming Languages",
  rust: "Programming Languages",
  html: "Programming Languages",
  css: "Programming Languages",
  sql: "Programming Languages",
  dart: "Programming Languages",
  swift: "Programming Languages",
  kotlin: "Programming Languages",

  // Frontend
  react: "Frontend & UI",
  "next.js": "Frontend & UI",
  nextjs: "Frontend & UI",
  vue: "Frontend & UI",
  "vue.js": "Frontend & UI",
  angular: "Frontend & UI",
  "tailwind css": "Frontend & UI",
  tailwind: "Frontend & UI",
  bootstrap: "Frontend & UI",
  figma: "Frontend & UI",
  "ui/ux": "Frontend & UI",
  redux: "Frontend & UI",
  svelte: "Frontend & UI",
  sass: "Frontend & UI",
  shadcn: "Frontend & UI",

  // Backend
  "node.js": "Backend & APIs",
  nodejs: "Backend & APIs",
  express: "Backend & APIs",
  "express.js": "Backend & APIs",
  nestjs: "Backend & APIs",
  fastapi: "Backend & APIs",
  django: "Backend & APIs",
  spring: "Backend & APIs",
  "spring boot": "Backend & APIs",
  flask: "Backend & APIs",
  "rest apis": "Backend & APIs",
  "rest api": "Backend & APIs",
  graphql: "Backend & APIs",
  supabase: "Backend & APIs",
  firebase: "Backend & APIs",
  aws: "Backend & APIs",
  gcp: "Backend & APIs",
  azure: "Backend & APIs",

  // Database & DevOps
  postgresql: "Databases & DevOps",
  postgres: "Databases & DevOps",
  mysql: "Databases & DevOps",
  mongodb: "Databases & DevOps",
  sqlite: "Databases & DevOps",
  redis: "Databases & DevOps",
  docker: "Databases & DevOps",
  git: "Databases & DevOps",
  github: "Databases & DevOps",
  gitlab: "Databases & DevOps",
  linux: "Databases & DevOps",
  postman: "Databases & DevOps",
  prisma: "Databases & DevOps",
  "ci/cd": "Databases & DevOps",
  kubernetes: "Databases & DevOps",
};

export function categorizeSkills(skillList: string[]) {
  const categorized: Record<string, string[]> = {
    "Programming Languages": [],
    "Frontend & UI Design": [],
    "Backend & APIs": [],
    "Databases & DevOps": [],
    "Other Tools & Skills": [],
  };

  skillList.forEach((skill) => {
    const key = skill.toLowerCase().trim();
    const mapped = SKILL_MAP[key];
    if (mapped === "Programming Languages") {
      categorized["Programming Languages"].push(skill);
    } else if (mapped === "Frontend & UI") {
      categorized["Frontend & UI Design"].push(skill);
    } else if (mapped === "Backend & APIs") {
      categorized["Backend & APIs"].push(skill);
    } else if (mapped === "Databases & DevOps") {
      categorized["Databases & DevOps"].push(skill);
    } else {
      categorized["Other Tools & Skills"].push(skill);
    }
  });

  return Object.entries(categorized).filter(([, items]) => items.length > 0);
}

// 🎓 Helper to parse education strings cleanly
export function parseEducation(eduString: string) {
  if (!eduString) return { school: "", degree: "", gpa: "", year: "" };
  const parts = eduString.split(",").map((s) => s.trim()).filter(Boolean);
  const school = parts[0] || "";
  let degree = "";
  let gpa = "";
  let year = "";

  for (let i = 1; i < parts.length; i++) {
    const part = parts[i];
    if (/gpa/i.test(part)) {
      gpa = part;
    } else if (/(\d{4}|ปี)/i.test(part)) {
      year = part;
    } else if (!degree) {
      degree = part;
    } else {
      degree += `, ${part}`;
    }
  }

  if (!degree && parts.length > 1) {
    degree = parts.slice(1).join(", ");
  }

  return { school, degree, gpa, year };
}

// 🧠 Dynamic Core Competencies Generator based on user skills
export function matchesKeyword(skill: string, keyword: string) {
  const s = skill.toLowerCase().trim();
  const k = keyword.toLowerCase().trim();
  if (s === k) return true;
  if (k.length <= 3) {
    const words = s.split(/[\s,./\-_]+/);
    return words.includes(k);
  }
  return s.includes(k);
}

export interface DomainConfig {
  id: string;
  title: string;
  keywords: string[];
  getDescription: (matched: string[]) => string;
}

export const DOMAIN_DEFINITIONS: DomainConfig[] = [
  {
    id: "frontend",
    title: "Frontend & UI Engineering",
    keywords: [
      "react",
      "next.js",
      "nextjs",
      "vue",
      "angular",
      "svelte",
      "tailwind",
      "tailwind css",
      "bootstrap",
      "html",
      "css",
      "sass",
      "redux",
      "typescript",
      "javascript",
      "shadcn",
    ],
    getDescription: (matched) =>
      `Building modern, responsive user interfaces and client-side applications with ${matched.slice(0, 3).join(", ")}.`,
  },
  {
    id: "backend",
    title: "Backend & API Architecture",
    keywords: [
      "node.js",
      "nodejs",
      "express",
      "nestjs",
      "fastapi",
      "django",
      "spring",
      "spring boot",
      "flask",
      "go",
      "golang",
      "php",
      "c#",
      ".net",
      "ruby",
      "rest apis",
      "rest api",
      "graphql",
    ],
    getDescription: (matched) =>
      `Architecting robust server-side services, endpoints, and data flows using ${matched.slice(0, 3).join(", ")}.`,
  },
  {
    id: "database",
    title: "Database & Data Systems",
    keywords: [
      "postgresql",
      "postgres",
      "mysql",
      "mongodb",
      "redis",
      "sqlite",
      "sql",
      "prisma",
      "supabase",
      "firebase",
      "oracle",
    ],
    getDescription: (matched) =>
      `Structuring relational schemas, query management, and persistent storage with ${matched.slice(0, 3).join(", ")}.`,
  },
  {
    id: "devops",
    title: "DevOps & Version Control",
    keywords: [
      "docker",
      "kubernetes",
      "git",
      "github",
      "gitlab",
      "ci/cd",
      "linux",
      "aws",
      "gcp",
      "azure",
      "terraform",
    ],
    getDescription: (matched) =>
      `Managing source code, containerization, and modern deployment practices utilizing ${matched.slice(0, 3).join(", ")}.`,
  },
  {
    id: "design",
    title: "UI/UX & Design Systems",
    keywords: [
      "figma",
      "ui/ux",
      "adobe xd",
      "sketch",
      "wireframing",
      "prototyping",
    ],
    getDescription: (matched) =>
      `Translating user requirements and interactive prototypes into cohesive visual designs using ${matched.slice(0, 3).join(", ")}.`,
  },
  {
    id: "ai_data",
    title: "Data Science & Machine Learning",
    keywords: [
      "python",
      "pandas",
      "numpy",
      "tensorflow",
      "pytorch",
      "machine learning",
      "deep learning",
      "ai",
      "data science",
      "scikit-learn",
      "data analysis",
      "r",
    ],
    getDescription: (matched) =>
      `Analyzing patterns, extracting actionable insights, and training predictive models using ${matched.slice(0, 3).join(", ")}.`,
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    keywords: [
      "flutter",
      "react native",
      "swift",
      "kotlin",
      "ios",
      "android",
      "dart",
    ],
    getDescription: (matched) =>
      `Creating smooth native and cross-platform mobile experiences on iOS & Android using ${matched.slice(0, 3).join(", ")}.`,
  },
  {
    id: "qa",
    title: "Testing & Quality Assurance",
    keywords: [
      "jest",
      "cypress",
      "selenium",
      "playwright",
      "testing",
      "postman",
    ],
    getDescription: (matched) =>
      `Writing automated test suites, validating API contracts, and ensuring software reliability using ${matched.slice(0, 3).join(", ")}.`,
  },
  {
    id: "security",
    title: "Security & Systems Engineering",
    keywords: [
      "security",
      "cybersecurity",
      "penetration testing",
      "network",
      "firewall",
      "auth",
    ],
    getDescription: (matched) =>
      `Implementing secure authentication, threat mitigation, and hardened system configurations with ${matched.slice(0, 3).join(", ")}.`,
  },
];

export function getDynamicCompetencies(skills: string[]) {
  if (!skills || skills.length === 0) return [];

  const matchedDomains: {
    id: string;
    title: string;
    matched: string[];
    count: number;
    description: string;
  }[] = [];

  for (const domain of DOMAIN_DEFINITIONS) {
    const matched: string[] = [];
    for (const skill of skills) {
      if (domain.keywords.some((k) => matchesKeyword(skill, k))) {
        matched.push(skill);
      }
    }
    if (matched.length > 0) {
      matchedDomains.push({
        id: domain.id,
        title: domain.title,
        matched,
        count: matched.length,
        description: domain.getDescription(matched),
      });
    }
  }

  // เรียงลำดับตามจำนวนสกิลที่ตรง เพื่อนำกลุ่มความถนัดหลักขึ้นมาก่อน
  matchedDomains.sort((a, b) => b.count - a.count);

  const results = matchedDomains.slice(0, 4).map((d) => ({
    title: d.title,
    description: d.description,
  }));

  // กรณีสกิลของผู้ใช้ครอบคลุมไม่ถึง 4 โดเมน ให้เติมการ์ดมาตรฐานวิศวกรรมซอฟต์แวร์
  const fallbacks = [
    {
      title: "Agile Adaptation & Clean Code",
      description:
        "Fast learner applying clean architecture, code maintainability, and active collaborative teamwork.",
    },
    {
      title: "Analytical Problem Solving",
      description:
        "Systematic approach to debugging, algorithmic reasoning, and delivering efficient technical solutions.",
    },
    {
      title: "Continuous Technical Growth",
      description:
        "Proactively mastering emerging industry tools, development best practices, and new technologies.",
    },
    {
      title: "Full-Stack Integration",
      description:
        "Bridging responsive frontends with scalable server endpoints and structured database systems.",
    },
  ];

  for (const fb of fallbacks) {
    if (results.length >= 4) break;
    if (!results.some((r) => r.title === fb.title)) {
      results.push(fb);
    }
  }

  return results;
}

export const formatUrl = (url?: string | null) => {
  if (!url) return "";
  return url.replace(/^https?:\/\/(www\.)?/, "");
};
