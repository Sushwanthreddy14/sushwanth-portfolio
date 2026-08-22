// ---------------------------------------------------------------------------
// SINGLE SOURCE OF TRUTH for all site content.
// Pulled from Sushwanth_Boyapally_Resume_ResearchAnalyst.docx — edit freely,
// no other file needs to change when you update this one.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Sushwanth Boyapally",
  role: "Data Analyst & Analytics Developer",
  tagline:
    "I turn messy data into clear decisions — building SQL, Python, and BI tools that people actually use.",
  location: "Memphis, TN",
  email: "sushwanthreddy14@gmail.com",
  phone: "(713) 392-2233",
  resumeUrl: "/resume.docx",
  bio:
    "I'm a research-minded data analyst and developer who's spent the last few years turning raw data into dashboards, reports, and tools people rely on daily. I split my time between building analytics systems — SQL pipelines, Power BI and Tableau-style reporting, and the occasional AI-assisted platform — and teaching high school Geometry, where the same instinct applies: look at the data on how students are actually doing, and adjust from there.",
  socials: [
    { label: "GitHub", href: "https://github.com/Sushwanthreddy14" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sushwanth-reddy-boyapally/" },
  ],
  availableForWork: true,
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
  featured?: boolean;
  size?: "lg" | "md"; // controls bento grid span
  // Optional: drop a screen recording in /public/videos and point videoUrl at
  // it (.mp4/.webm, no audio needed — it always plays muted). Without one,
  // the card falls back to an animated placeholder automatically.
  videoUrl?: string;
  poster?: string; // optional still frame shown before the video plays
};

export const projects: Project[] = [
  {
    slug: "pulse",
    title: "Pulse",
    description:
      "A single-user habit, task, and birthday tracker PWA with Web Push reminders — Postgres cron jobs driving an edge function that sends notifications on schedule.",
    tags: ["Next.js", "Supabase", "Deno", "PWA"],
    featured: true,
    size: "lg",
    // repo: "https://github.com/yourhandle/pulse",
    // videoUrl: "/videos/pulse-demo.mp4",
  },
  {
    slug: "ai-data-storytelling",
    title: "AI-Assisted Data Storytelling Platform",
    description:
      "An AI-assisted analytics platform that interprets structured datasets and answers plain-language questions about performance trends, turning raw reporting output into clear summaries stakeholders can act on.",
    tags: ["Python", "SQL", "OpenAI API", "ETL"],
    size: "md",
  },
  {
    slug: "cdr-analytics",
    title: "CDR Analytics & Compliance Reporting",
    description:
      "An analytics and process-improvement system that processes, validates, and analyzes structured datasets — with dashboards tracking trends, anomalies, and operational performance for compliance reviews.",
    tags: ["SQL", "Python", "Tableau", "ETL"],
    size: "md",
  },
  {
    slug: "executive-dashboard-system",
    title: "Quality & Executive Dashboard System",
    description:
      "A governed dashboard system tracking operational KPIs and process-improvement metrics for leadership — with documented metric definitions and data lineage so the numbers stay trustworthy over time.",
    tags: ["Tableau", "Power BI", "SQL", "Excel"],
    size: "md",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Query & Programming", items: ["SQL", "Python", "ETL Workflows", "OpenAI API"] },
  { group: "BI & Reporting", items: ["Power BI", "Tableau", "Excel", "KPI Dashboards"] },
  {
    group: "Research & Analysis",
    items: ["Research Design", "Survey Design", "Program Evaluation", "Data Validation"],
  },
  {
    group: "Delivery & Collaboration",
    items: ["Requirement Gathering", "Documentation", "Process Improvement", "Stakeholder Reporting"],
  },
];

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  description: string;
};

export const experience: ExperienceItem[] = [
  {
    role: "Data Analyst & Analytics Solutions Developer",
    org: "I-Cube Solutions · Remote",
    period: "May 2022 — Present",
    description:
      "Build and maintain SQL, Excel, Power BI, and Tableau-style dashboards for cross-functional teams, fulfilling ad hoc analysis requests and delivering executive-ready KPI reporting. Reduced manual reporting effort by over 40% through process improvements.",
  },
  {
    role: "Secondary Classroom Teacher — Mathematics",
    org: "Memphis-Shelby County Schools · Memphis, TN",
    period: "Oct 2024 — Present",
    description:
      "Teach high school Geometry to grades 9–12, using student performance data to adjust instruction and identify learning gaps, while maintaining accurate progress records for students, parents, and staff.",
  },
];

export const education: ExperienceItem[] = [
  {
    role: "M.S. Data Science",
    org: "University of Memphis · Memphis, TN",
    period: "Aug 2022 — May 2024",
    description: "",
  },
  {
    role: "B.Tech in Computer Science",
    org: "ICFAI Foundation for Higher Education · Hyderabad, India",
    period: "Jul 2017 — Dec 2021",
    description: "",
  },
];

export type WritingPost = {
  title: string;
  excerpt: string;
  href: string;
  date: string;
  readTime: string;
};

// No blog engine yet — these link out to wherever you're currently writing
// (Substack, Medium, dev.to, etc). Swap hrefs once you have real posts.
export const writing: WritingPost[] = [
  {
    title: "What teaching Geometry taught me about data storytelling",
    excerpt: "Both jobs come down to the same thing: know your audience, then simplify without losing the truth.",
    href: "#",
    date: "Coming soon",
    readTime: "5 min",
  },
  {
    title: "The dashboard nobody used (and what I changed)",
    excerpt: "A reporting tool cutting 40% of manual work still failed at first — here's why, and the fix.",
    href: "#",
    date: "Coming soon",
    readTime: "4 min",
  },
  {
    title: "Letting an LLM read the spreadsheet so I don't have to",
    excerpt: "Notes on building an AI layer over structured data without losing trust in the numbers.",
    href: "#",
    date: "Coming soon",
    readTime: "4 min",
  },
];
