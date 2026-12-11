export const skillGroups = [
  {
    label: "AI / ML",
    items: [
      "Generative AI",
      "LLMs",
      "RAG",
      "Embeddings",
      "Vector Search",
      "AI Agents",
      "Model Evaluation",
      "PyTorch",
      "Hugging Face",
    ],
  },
  {
    label: "Languages",
    items: ["Python", "Java", "JavaScript", "SQL", "OOP", "Data Structures & Algorithms"],
  },
  {
    label: "Frameworks",
    items: ["DeepEval", "LangChain", "LangGraph", "FastAPI", "REST APIs", "Next.js", "React"],
  },
  {
    label: "Cloud, Databases & DevOps",
    items: ["AWS", "PostgreSQL", "Docker", "Git", "GitHub", "CI/CD"],
  },
];

export const experience = [
  {
    role: "Data Analyst Intern",
    company: "Airkrit India",
    date: "May — Aug 2026",
    points: [
      "Built scalable data preprocessing and analysis pipelines in Python, Pandas, and NumPy on 10K+ records, applying data cleaning, feature engineering, and anomaly detection to uncover sales and customer behavior trends.",
      "Created 15+ data visualizations for stakeholder decision-making and automated LLM-based (GenAI) report generation, reducing manual reporting time by 30%.",
    ],
    tech: ["Python", "Pandas", "NumPy", "GenAI"],
  },
];

export const projects = [
  {
    tag: "RAG Evaluation",
    date: "Sep — Nov 2026",
    title: "RAGOps",
    subtitle: "RAG Evaluation & Optimization Platform",
    link: "ragops-platform.vercel.app",
    href: "https://ragops-platform.vercel.app",
    points: [
      "Engineered a controlled RAG evaluation framework benchmarking 3 pipeline versions across 105 questions and 10 metrics, with a fixed dataset, embedding model and LLM judge to compare retrieval and chunking changes.",
      "Improved context relevancy by 2.5× (0.11 → 0.27) and reduced cost per query by 34%, validated using DeepEval across 43 judged questions, by implementing heading-aware section chunking and score-margin dynamic top-k retrieval (2–4 chunks), while maintaining 1.00 faithfulness and 0% hallucination rate on evaluated samples.",
      "Reduced retrieved context by 54% compared with a 1,000-character baseline, while maintaining 0.988 any-hit rate, across 7 retrieval configurations and 85 answerable questions, by developing a judge-free evaluation harness to optimize chunk size and retrieval score margins without LLM calls.",
    ],
    tech: ["DeepEval", "FastAPI", "Qdrant"],
  },
  {
    tag: "GenAI / RAG",
    date: "Aug — Sep 2026",
    title: "DataPilot",
    subtitle: "Ambiguity-Aware Text-to-SQL System",
    link: "datapilot-dp.vercel.app",
    href: "https://datapilot-dp.vercel.app",
    points: [
      "Built a RAG-based Text-to-SQL system using LLMs, embeddings, and vector search over PostgreSQL, achieving 87% SQL execution accuracy on 100+ test queries.",
      "Designed an ambiguity detection layer classifying queries as clear/ambiguous/invalid with 91% classification accuracy, reducing incorrect SQL execution.",
      "Built multi turn clarification workflows for ambiguous queries (e.g., “best customer” by revenue/orders/frequency), with schema-aware retrieval across 5+ tables and 20+ columns, plus SELECT-only guardrails preventing destructive query execution.",
    ],
    tech: ["FastAPI", "RAG", "LangChain", "PostgreSQL"],
  },
  {
    tag: "Agentic AI",
    date: "May — Jul 2026",
    title: "Agenza",
    subtitle: "Agentic AI Research Assistant",
    link: "agenza-research.vercel.app",
    href: "https://agenza-research.vercel.app", // TODO: paste the full Agenza repo URL
    points: [
      "Built a 4-node agentic AI pipeline (planner, researcher, writer, critic) in LangGraph with LLM tool calling. One run produced a report citing 21 sources from 5 sub-questions.",
      "Improved reliability and security with fallback across 3 LLM providers (Groq, Gemini, Mistral) using API-key rotation, an SSRF-safe web reader, and citation checks that drop invented URLs.",
      "Wrote 49 offline pytest tests with a mocked LLM and tools, covering agent loops, API-key fallback, rate limits, streaming endpoints, and CORS.",
    ],
    tech: ["Python", "LangGraph", "FastAPI"],
  },
];

export const education = [
  {
    degree: "B.Tech, Computer Science",
    school: "KIET Deemed to be University",
    year: "Oct 2023 — Jun 2027",
    score: "7.48 GPA",
  },
  {
    degree: "Class XII (ISC)",
    school: "Rani Laxmi Bai Memorial School",
    year: "2021 — 2022",
    score: "84%",
  },
  {
    degree: "Class X (ICSE)",
    school: "Rani Laxmi Bai Memorial School",
    year: "2019 — 2020",
    score: "86%",
  },
];

export const certifications = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    date: "Sep 2025",
  },
];
export const X_PROFILE = "https://x.com/riteshpatel1884";

// Every field except `text` and `date` is optional.
//  - image:  put the file in /public/feed/ and use "/feed/name.png"
//  - link:   { label, url, href }  -> renders a clickable link card
//  - stats:  any of replies / reposts / likes / views (strings)
//  - postUrl: the post's own URL on X (falls back to your profile)
//  - pinned: shows a "Pinned" badge
//  - onX:    set to false for anything that is NOT an X post (a blog update,
//            a launch note, a certificate...). It hides the X handle and X icon.
export const feedPosts = [
  {
    id: "banned-to-news18",
    date: "Dec 9, 2026",
    text: "Officially banned from campus placements before getting my first job. 🥳",
    image: "/feed/placement-ban.png",
    link: {
      label: "'Officially Banned Before My First Job': Student Says He Was Blocked From Campus Placements",
      url: "news18.com",
      href: "https://www.news18.com/viral/", // TODO: paste the full News18 article URL
    },
    stats: {},
    postUrl: X_PROFILE,
  },
  {
    id: "buncho-goldmine",
    date: "Oct 30, 2026",
    pinned: true,
    text: "Students targeting AI/ML Engineer roles in 2026, this is a goldmine.",
    link: {
      label: "Buncho — predictions & challenges",
      url: "buncho.live",
      href: "https://buncho.live",
    },
    stats: { replies: "13", reposts: "152", likes: "1.8K", views: "179K" },
    postUrl: X_PROFILE,
  },
];

/* ---------------------------------------------------------- */
/* Result figures shown beside each project (from the bullets) */
/* ---------------------------------------------------------- */
export const results = {
  RAGOps: [
    { l: "Context relevancy", t: "0.11 to 0.27" },
    { l: "Cost per query", t: "34% lower" },
    { l: "Retrieved context", t: "54% less" },
  ],
  DataPilot: [
    { l: "SQL execution accuracy", t: "87%" },
    { l: "Ambiguity classification", t: "91%" },
  ],
  Agenza: [
    { l: "Pipeline nodes", t: "4" },
    { l: "Sources in one report", t: "21" },
    { l: "LLM providers", t: "3" },
    { l: "Offline tests", t: "49" },
  ],
};

export const EMAIL = "riteshpatel1884@gmail.com";

export const NAME = "Ritesh Patel";
export const HANDLE = "riteshpatel1884";
export const PHONE = "+91 8858295418";
export const GITHUB = "https://github.com/riteshpatel1884";
export const LINKEDIN = "https://linkedin.com/in/riteshpatel1884";
export const SITE = "https://buncho.live";
/* Copied from your X profile on 11 Dec 2026. Update when they change. */
export const FOLLOWERS = "4,932";
export const FOLLOWING = "342";

/* How each system works. These are the steps a reel plays through. */
export const flows = {
  RAGOps: ["105-question dataset", "Heading-aware chunking", "Dynamic top-k, 2 to 4 chunks", "DeepEval judge scores it"],
  DataPilot: ["Question in plain English", "Clear, ambiguous or invalid?", "Schema-aware retrieval", "SELECT-only SQL runs"],
  Agenza: ["Planner splits the question", "Researcher reads the web", "Writer drafts the report", "Critic checks citations"],
};

/* Your original resume PDF lives at public/Ritesh_Patel_Resume.pdf. Replace that file to update it. */
export const RESUME_URL = "/Ritesh_Patel_Resume.pdf";
