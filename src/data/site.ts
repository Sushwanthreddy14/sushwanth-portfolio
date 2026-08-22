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
  // Detail-page-only fields — shown on /work/[slug], not on the card.
  role?: string;
  timeline?: string;
  problem?: string;
  longDescription?: string;
  features?: string[];
  outcome?: string;
};

export const projects: Project[] = [
  {
    slug: "classpulse",
    title: "ClassPulse",
    description:
      "A classroom formative-assessment app for teachers — score students live during a lesson and get auto-generated reteach, misconception, and enrichment groups on the spot.",
    tags: ["React Native", "Expo", "Supabase", "React Navigation"],
    featured: true,
    size: "lg",
    role: "Solo developer",
    timeline: "2025 — ongoing",
    problem:
      "Teaching Geometry to 100+ students a day, I couldn't tell in real time who needed a reteach, who had a specific misconception, and who was ready to move on — by the time exit-ticket data was tallied, the lesson was already over.",
    longDescription:
      "ClassPulse is a React Native/Expo app built to score students against an 11-point performance scale (from Not Attempted through Exceeding Expectations) component by component through a lesson — warm-up, guided practice, independent practice, exit ticket. Each score maps to a numeric value and a color-coded level, and the app automatically clusters students into actionable groups: Reteach, Same Misconception, Teacher Support, Independent Practice, and Enrichment, so grouping decisions for the next class period are already made by the time the bell rings. Data is synced through Supabase, with dashboard, class roster, student profile, and trend-reporting screens built on React Navigation.",
    features: [
      "11-level performance scale scored per lesson component (warm-up through exit ticket)",
      "Automatic reteach / misconception / enrichment grouping based on live scores",
      "Per-student trend charts and class-level pulse/stat views",
      "Supabase-backed auth, classes, and student records with offline-friendly local state",
      "Lesson builder tied to a slide-by-slide component template",
    ],
    outcome:
      "Turns a lesson's worth of scattered observations into grouping decisions I can act on before the next class, instead of after grading that night.",
    // repo: "https://github.com/Sushwanthreddy14/classpulse-mobile",
    // videoUrl: "/videos/classpulse-demo.mp4",
  },
  {
    slug: "pulse",
    title: "Pulse",
    description:
      "A single-user habit, task, and birthday tracker PWA with Web Push reminders — Postgres cron jobs driving an edge function that sends notifications on schedule.",
    tags: ["Next.js", "Supabase", "Deno", "PWA"],
    size: "md",
    role: "Solo developer",
    timeline: "2026",
    problem:
      "Sticky notes and three different apps for habits, tasks, and birthdays meant reminders either didn't show up or showed up in the wrong place.",
    longDescription:
      "Pulse is a single-user PWA — one HTML file, no build step, no framework — for tracking daily habits, one-off tasks, and birthdays. Recurring items share a frequency/days scheduling model; completions are stored as a Postgres date array rather than a join table, keeping 'did I do this today' a single array lookup. A pg_cron job hits a Deno edge function every minute, which checks what's due right now in a fixed timezone, dedupes against a sent_notifications table, and pushes a Web Push notification — with dead subscriptions cleaned up automatically on send failure.",
    features: [
      "Habit, task, and birthday tracking in one offline-capable PWA",
      "Web Push reminders driven by a once-a-minute Postgres cron job",
      "Dedup logic so the same reminder never fires twice for one day",
      "Eisenhower-matrix priority tagging for tasks",
      "Zero build step — one HTML file, deployed straight to Netlify on push",
    ],
    outcome: "Replaced three separate apps with one that actually reminds me on time.",
    // repo: "https://github.com/Sushwanthreddy14/pulse",
    // videoUrl: "/videos/pulse-demo.mp4",
  },
  {
    slug: "ai-data-storytelling",
    title: "AI-Assisted Data Storytelling Platform",
    description:
      "An AI-assisted analytics platform that interprets structured datasets and answers plain-language questions about performance trends, turning raw reporting output into clear summaries stakeholders can act on.",
    tags: ["Python", "SQL", "OpenAI API", "ETL"],
    size: "md",
    role: "Analytics developer",
    timeline: "I-Cube Solutions",
    problem:
      "Stakeholders had access to dashboards but not the time to interpret them — every review meeting turned into someone asking 'so what does this actually mean' about a chart they were already looking at.",
    longDescription:
      "Built an AI-assisted layer on top of existing structured reporting data: an ETL pipeline cleans and stages the data, SQL views expose the metrics that matter, and a Python service wraps the OpenAI API to let stakeholders ask plain-language questions — 'why did completion rates drop in March' — and get a written summary grounded in the underlying numbers rather than a hallucinated guess.",
    features: [
      "ETL pipeline staging structured datasets for question-answering",
      "OpenAI API layer constrained to the underlying SQL views, not free-form generation",
      "Plain-language Q&A over performance trends and KPIs",
      "Data storytelling output formatted for non-technical stakeholders",
    ],
    outcome: "Cut the back-and-forth in review meetings by letting people ask the dashboard directly.",
  },
  {
    slug: "cdr-analytics",
    title: "CDR Analytics & Compliance Reporting",
    description:
      "An analytics and process-improvement system that processes, validates, and analyzes structured datasets — with dashboards tracking trends, anomalies, and operational performance for compliance reviews.",
    tags: ["SQL", "Python", "Tableau", "ETL"],
    size: "md",
    role: "Analytics developer",
    timeline: "I-Cube Solutions",
    problem:
      "Compliance reviews depended on manually assembled spreadsheets that were already stale by the time anyone looked at them.",
    longDescription:
      "Designed an ETL and validation pipeline that ingests structured call/detail-record-style datasets, flags anomalies and inconsistencies, and feeds Tableau dashboards tracking trends and operational performance over time — giving compliance reviewers a current, trustworthy view instead of a monthly spreadsheet dump.",
    features: [
      "Python + SQL validation rules catching anomalies before they hit reporting",
      "ETL workflows standardizing inconsistent source formats",
      "Tableau dashboards for trend, anomaly, and timeline monitoring",
      "Executive-ready summaries translating raw findings into action items",
    ],
    outcome: "Moved compliance reporting from a monthly manual pull to an always-current dashboard.",
  },
  {
    slug: "executive-dashboard-system",
    title: "Quality & Executive Dashboard System",
    description:
      "A governed dashboard system tracking operational KPIs and process-improvement metrics for leadership — with documented metric definitions and data lineage so the numbers stay trustworthy over time.",
    tags: ["Tableau", "Power BI", "SQL", "Excel"],
    size: "md",
    role: "Analytics developer",
    timeline: "I-Cube Solutions",
    problem:
      "Two dashboards showing the 'same' metric with different numbers is worse than no dashboard — nobody trusts either one after that.",
    longDescription:
      "Built a governed KPI reporting system for leadership: SQL queries spanning multiple tables, joins, and subqueries prepare validated datasets, which feed Tableau and Power BI dashboards. The part that mattered as much as the dashboards themselves was the governance layer underneath — documented metric definitions and data-lineage notes so that a KPI means the same thing everywhere it's shown, and stays that way as the underlying tables change.",
    features: [
      "Multi-table SQL with joins and subqueries for validated reporting datasets",
      "Tableau + Power BI dashboards for executive KPI tracking",
      "Documented metric definitions and data lineage for long-term reliability",
      "Reporting standards and governance docs for future maintainers",
    ],
    outcome: "Reduced manual reporting effort by over 40% while making the numbers something people trusted.",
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
