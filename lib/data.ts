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
      "Reconciled 800+ product records across two platforms.",
      "Rebuilt Analytics queries with partitions and MERGE.",
      "Tested BigQuery pipelines through Airflow DAGs.",
    ],
    summary: "Cleaner product data, far cheaper analytics queries.",
    stack: ["SQL", "BigQuery", "Airflow", "GCP"],
    tags: ["SQL", "BigQuery", "Apache Airflow"],
  },
  {
    id: "02", company: "H-E-B", role: "Software Engineering Intern", period: "Jun – Aug 2025", year: "2025", location: "Austin, TX",
    stat: "3h → 15m", statLabel: "Deployment time after CI/CD automation",
    highlights: [
      "FastAPI service moving supplier data to BWCE.",
      "Dockerized and automated deploys with CI/CD.",
      "Unlocked 75% of workflows to migrate.",
    ],
    summary: "Faster, automated supplier-data deploys.",
    stack: ["Python", "FastAPI", "Docker", "CI/CD"],
    tags: ["Python", "FastAPI", "Docker", "CI/CD"],
  },
  {
    id: "03", company: "iCode", role: "Coding Instructor", period: "May – Nov 2024", year: "2024", location: "Leander, TX",
    stat: "10+", statLabel: "Students mentored in full-stack web development",
    highlights: [
      "Taught students to ship real websites.",
      "Ran a summer camp: Lua via Roblox.",
      "Intro to game design for beginners.",
    ],
    summary: "Taught web dev and game design.",
    stack: ["HTML", "CSS", "JavaScript", "Lua"],
    tags: ["HTML/CSS", "JavaScript", "Lua"],
  },
];

export const projects = [
  {
    id: "01", title: "Lectures Plus", org: "Longhorn Developers (UT Austin-sponsored)", year: "Ongoing", category: "Browser Extension",
    blurb: "Better search and navigation for lecture transcripts in an extension used by 700+ students.",
    tags: ["TypeScript"],
  },
  {
    id: "02", title: "Ante", org: "Texas Blockchain — University Blockchain Conference 2026", year: "Apr 2025", category: "dApp",
    blurb: "USDC staking dApp with on-chain escrow, timed refunds, and judge-voted disputes.",
    tags: ["Rust", "Anchor", "React Native", "PostgreSQL"],
  },
  {
    id: "03", image: "drawbridge", title: "DrawBridge", org: "Texas Convergent — Best Tech Award", year: "Apr 2025", category: "VS Code Extension",
    blurb: "VS Code extension that quizzes you on the AI-written code you just accepted.",
    tags: ["VS Code API", "SQLite", "LLMs"],
  },
];

export const research = [
  {
    id: "R-001",
    title: "Crypto Market Sentiment", // placeholder label — replace with the exact paper title
    venue: "IEEE Access",
    year: "2024 – 2026",
    status: "Top 10 Recent Paper, SSRN",
    lab: "Dr. Huifang Qin’s Finance and Computer Engineering Lab",
    summary:
      "Fine-tuned BERTweet and FastText on 6M+ Reddit comments to read crypto market sentiment.",
    href: "https://ieeexplore.ieee.org/document/11513234/",
    tags: ["NLP", "BERTweet", "FastText", "Finance"],
  },
];
