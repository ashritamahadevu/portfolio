// Source: Main_SWE_Resume.pdf
export const profile = {
  name: "Ashrita Mahadevu",
  role: "Software Engineer",
  tagline:
    "Statistics & Data Science student at UT Austin building full-stack, data, and blockchain software.",
  location: "Austin, TX",
  email: "mahadevuashrita@gmail.com",
  phone: "(669) 350-8506",
  links: [
    { label: "Email", value: "mahadevuashrita@gmail.com", href: "mailto:mahadevuashrita@gmail.com" },
    { label: "LinkedIn", value: "linkedin.com/in/ashrita-mahadevu", href: "https://linkedin.com/in/ashrita-mahadevu" },
    { label: "Phone", value: "(669) 350-8506", href: "tel:+16693508506" },
  ],
};

export const education = {
  school: "University of Texas at Austin",
  degree: "B.S. in Statistics and Data Science & Computer Science (Minor)",
  graduation: "May 2029",
  gpa: "4.0 / 4.0",
  courses: [
    "Data Science Principles",
    "Introduction to Programming",
    "Data Structures and Algorithms",
    "Multivariable Calculus",
  ],
};

export const techStack = [
  { group: "Languages", items: ["Java", "Python", "SQL", "Rust", "TypeScript", "JavaScript", "R", "HTML", "CSS", "Lua"] },
  { group: "Tools & Frameworks", items: ["React Native", "Next.js", "React.js", "FastAPI", "Flask", "Node.js", "Anchor", "REST APIs", "Apache Airflow", "BigQuery", "ggplot2", "dplyr"] },
  { group: "Dev Tools & Cloud", items: ["Git", "Docker", "CI/CD Pipelines", "PostgreSQL", "Supabase", "Google Cloud Platform", "VS Code Extension API", "Solana Web3.js", "Google Colab", "Salesforce Commerce Cloud", "Salsify"] },
  { group: "Data / ML", items: ["Pandas", "NumPy", "PyTorch", "Matplotlib", "Seaborn", "Hugging Face Transformers", "BERTweet", "FastText", "yfinance"] },
];

export const experience = [
  {
    id: "01", company: "YETI", role: "Software Engineering Intern", period: "Jun – Aug 2026", year: "2026", location: "Austin, TX",
    stat: "−98.89%", statLabel: "Google Analytics query processing cost",
    highlights: [
      "SQL matching logic reconciling 800+ product records across Salesforce Commerce Cloud and Salsify.",
      "Partitioned tables, MERGE statements, and flattened tables in the Analytics queries.",
      "Validated BigQuery transforms by triggering and monitoring Apache Airflow DAGs.",
    ],
    summary: "Cleaned up product data across two commerce platforms, cut the cost of Google Analytics queries, and checked BigQuery pipelines in Airflow.",
    stack: ["SQL", "BigQuery", "Airflow", "GCP"],
    bullets: [
      "Resolved data inconsistencies across 800+ product records with SQL-based matching logic reconciling product names between Salesforce Commerce Cloud and Salsify (PXM Platform).",
      "Refactored Google Analytics SQL queries using partitioned tables, MERGE statements, and flattened tables, cutting data processing costs by 98.89%.",
      "Validated and tested BigQuery data transformations by triggering and monitoring Apache Airflow DAGs.",
    ],
    tags: ["SQL", "BigQuery", "Apache Airflow"],
  },
  {
    id: "02", company: "H-E-B", role: "Software Engineering Intern", period: "Jun – Aug 2025", year: "2025", location: "Austin, TX",
    stat: "3h → 15m", statLabel: "Deployment time after CI/CD automation",
    highlights: [
      "Python FastAPI service transforming warehouse supplier data from TIBCO BW5 to BWCE.",
      "Containerized with Docker; automated build, test, and deploy with CI/CD pipelines.",
      "Enabled migration of 75% of warehouse supplier data workflows to BWCE.",
    ],
    summary: "Built the service that moves warehouse supplier data to a container-based TIBCO runtime, and automated its deployment.",
    stack: ["Python", "FastAPI", "Docker", "CI/CD"],
    bullets: [
      "Developed a Python FastAPI web service to transform warehouse supplier data from TIBCO BW5 to TIBCO BW Container Edition (BWCE).",
      "Containerized services with Docker and automated build, test, and deploy with CI/CD, cutting deployment time from 3 hours to 15 minutes.",
      "Enabled migration of 75% of warehouse supplier data workflows to BWCE.",
    ],
    tags: ["Python", "FastAPI", "Docker", "CI/CD"],
  },
  {
    id: "03", company: "iCode", role: "Coding Instructor", period: "May – Nov 2024", year: "2024", location: "Leander, TX",
    stat: "10+", statLabel: "Students mentored in full-stack web development",
    highlights: [
      "Guided students to build and locally deploy websites with HTML, CSS, and JavaScript.",
      "Led a summer programming camp teaching Lua through Roblox game development.",
      "Introduced core game design concepts to beginners.",
    ],
    summary: "Taught web development fundamentals and ran a summer camp on Lua and game design.",
    stack: ["HTML", "CSS", "JavaScript", "Lua"],
    bullets: [
      "Mentored 10+ students in full-stack web development fundamentals, guiding them to build and locally deploy websites with HTML, CSS, and JavaScript.",
      "Led a summer programming camp teaching Lua through Roblox game development and core game design concepts.",
    ],
    tags: ["HTML/CSS", "JavaScript", "Lua"],
  },
];

export const projects = [
  {
    id: "01", title: "Lectures Plus", org: "Longhorn Developers (UT Austin-sponsored)", year: "Ongoing", category: "Browser Extension",
    bullets: [
      "Improving the TypeScript interface for searching and navigating lecture transcripts in an extension with 700+ users.",
      "Integrating Canvas functionality and resolving Linear-tracked issues.",
    ],
    tags: ["TypeScript"],
  },
  {
    id: "02", title: "Ante", org: "Texas Blockchain — University Blockchain Conference 2026", year: "Apr 2025", category: "dApp",
    bullets: [
      "Built a USDC stablecoin staking dApp across on-chain escrow accounts (Anchor/Rust), PostgreSQL, and a React Native client.",
      "Engineered time-bound refunds for escrowed funds via on-chain program logic.",
      "Implemented image-hash verification of goal evidence and judge voting to resolve disputes.",
    ],
    tags: ["Rust", "Anchor", "React Native", "PostgreSQL"],
  },
  {
    id: "03", image: "drawbridge", title: "DrawBridge", org: "Texas Convergent — Best Tech Award", year: "Apr 2025", category: "VS Code Extension",
    bullets: [
      "Built a VS Code extension and full quiz UI that generates adaptive, LLM-based questions about AI-written code.",
      "Developed a project file map to decide which files need verification, with SQLite storage.",
      "Implemented hooks capturing code from Claude and Cursor to feed context-aware verification checks.",
    ],
    tags: ["VS Code API", "SQLite", "LLMs"],
  },
];

export const research = [
  {
    id: "R-001",
    title: "Cryptocurrency Market Prediction via Social Sentiment",
    venue: "IEEE Access",
    year: "2024 – 2026",
    status: "Published · Top 10 Recent Paper on SSRN",
    lab: "Dr. Huifang Qin’s Finance and Computer Engineering Lab — Aspiring Scholars Directed Research Program (Fremont, CA, Remote)",
    bullets: [
      "Fine-tuned BERTweet and trained FastText models on 6M+ Reddit comments to extract cryptocurrency market sentiment, using Hugging Face Transformers for large-scale NLP.",
      "Used yfinance, pandas, NumPy, Matplotlib, and Seaborn to process financial data for visualizations.",
      "Published in IEEE Access; recognized as a Top 10 Recent Research Paper on the Social Science Research Network (SSRN).",
    ],
    tags: ["NLP", "BERTweet", "FastText", "Finance"],
  },
];
