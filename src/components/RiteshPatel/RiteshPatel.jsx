import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GitHubCalendar } from "react-github-calendar";

/* ---------------------------------------------------------- */
/* Icons                                                       */
/* ---------------------------------------------------------- */
const Icon = ({ children, size = 18, className = "", style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
  >
    {children}
  </svg>
);

const GithubIcon = (p) => (
  <Icon {...p}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </Icon>
);
const LinkedinIcon = (p) => (
  <Icon {...p}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </Icon>
);
const MailIcon = (p) => (
  <Icon {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 6-10 7L2 6" />
  </Icon>
);
const PhoneIcon = (p) => (
  <Icon {...p}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
  </Icon>
);
const PinIcon = (p) => (
  <Icon {...p}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
);
const SunIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </Icon>
);
const MoonIcon = (p) => (
  <Icon {...p}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
  </Icon>
);
const AwardIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </Icon>
);

const navLinks = [
  { id: "work", label: "Work" },
  { id: "feed", label: "Feed" },
  { id: "background", label: "Background" },
  { id: "skills", label: "Skills" },
  { id: "activity", label: "Activity" },
  { id: "contact", label: "Contact" },
];

const skillGroups = [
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

const experience = [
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

const projects = [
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
    tag: "Agentic Platform",
    date: "May — Jul 2026",
    title: "Agenza",
    subtitle: "Autonomous Job Search Agent",
    link: "agenza-job.vercel.app",
    href: "https://agenza-job.vercel.app",
    points: [
      "Built a full-stack agentic job-search application with Next.js, LangGraph, and LLMs to interpret natural-language requests, autonomously run job discovery and filtering, and use LangChain tool calling for dynamic tool selection, saving 2 hours/week.",
      "Developed resume-aware retrieval and LLM-based matching to extract candidate skills, generate relevance scores, and prioritize opportunities, increasing match relevance accuracy by 15%.",
      "Implemented agent state and conversational memory to retain user preferences and context across multi-step workflows, reducing redundant search inputs by 25%.",
    ],
    tech: ["Next.js", "LangGraph", "PostgreSQL"],
  },
];

const education = [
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

const certifications = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    date: "Sep 2025",
  },
];
const HeartIcon = (p) => (
  <Icon {...p}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </Icon>
);
const RepostIcon = (p) => (
  <Icon {...p}>
    <path d="m17 2 4 4-4 4" />
    <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
    <path d="m7 22-4-4 4-4" />
    <path d="M21 13v1a4 4 0 0 1-4 4H3" />
  </Icon>
);
const ChartIcon = (p) => (
  <Icon {...p}>
    <path d="M3 3v18h18" />
    <path d="M7 15v3M12 9v9M17 12v6" />
  </Icon>
);
const CommentIcon = (p) => (
  <Icon {...p}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </Icon>
);
const ArrowUpRightIcon = (p) => (
  <Icon {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Icon>
);
const PinFilledIcon = (p) => (
  <Icon {...p}>
    <path d="M12 17v5M9 3h6l-1 7 3 3v2H7v-2l3-3z" />
  </Icon>
);
const XLogo = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const VerifiedBadge = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#1D9BF0" role="img" aria-label="Verified account">
    <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.8c.67 1.31 1.91 2.2 3.34 2.2s2.67-.89 3.34-2.2c1.39.46 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z" />
  </svg>
);

const X_PROFILE = "https://x.com/riteshpatel1884";

// Every field except `text` and `date` is optional.
//  - image:  put the file in /public/feed/ and use "/feed/name.png"
//  - link:   { label, url, href }  -> renders a clickable link card
//  - stats:  any of replies / reposts / likes / views (strings)
//  - postUrl: the post's own URL on X (falls back to your profile)
//  - pinned: shows a "Pinned" badge
//  - onX:    set to false for anything that is NOT an X post (a blog update,
//            a launch note, a certificate...). It hides the X handle and X icon.
const feedPosts = [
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
const results = {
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
    { l: "Match relevance", t: "+15%" },
    { l: "Redundant search inputs", t: "-25%" },
    { l: "Time saved", t: "2 hours a week" },
  ],
};

const Metric = ({ m }) => (
  <div className="rp-metric">
    <span>{m.l}</span>
    <b>{m.t}</b>
  </div>
);

const Project = ({ p }) => {
  const [open, setOpen] = useState(false);
  return (
    <article className="rp-project">
      <div className="rp-project-head">
        <p className="rp-meta">{p.tag}, {p.date}</p>
        <h3>{p.title}</h3>
        <p className="rp-sub">{p.subtitle}</p>
        <a className="rp-link" href={p.href} target="_blank" rel="noopener noreferrer">
          {p.link} <ArrowUpRightIcon size={14} />
        </a>
        <ul className="rp-stack">{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <div className="rp-project-body">
        <div className="rp-metrics">{results[p.title].map((m) => <Metric key={m.l} m={m} />)}</div>
        <button className="rp-more" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Hide the details" : "How it was built"}
          <span className="rp-chev" data-open={open} />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              className="rp-points"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {p.points.map((pt, i) => <li key={i}>{pt}</li>)}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
};

const FeedCard = ({ post }) => {
  const [imgOk, setImgOk] = useState(true);
  const s = post.stats || {};
  return (
    <article className="rp-post">
      <div className="rp-post-head">
        <img src="/logo.png" alt="" className="rp-post-av" />
        <div>
          <b>Ritesh Patel{post.onX !== false && <VerifiedBadge size={18} />}</b>
          <span>{post.onX === false ? post.date : "@riteshpatel1884, " + post.date}{post.pinned ? ", pinned" : ""}</span>
        </div>
        {post.onX !== false && (
          <a href={post.postUrl || X_PROFILE} target="_blank" rel="noopener noreferrer" aria-label="View post on X" className="rp-icon-btn">
            <XLogo size={14} />
          </a>
        )}
      </div>
      <p className="rp-post-text">{post.text}</p>
      {post.image && imgOk && (
        <img src={post.image} alt="" loading="lazy" className="rp-post-img" onError={() => setImgOk(false)} />
      )}
      {post.link && (
        <a href={post.link.href} target="_blank" rel="noopener noreferrer" className="rp-post-link">
          <span><b>{post.link.label}</b><small>{post.link.url}</small></span>
          <ArrowUpRightIcon size={16} />
        </a>
      )}
      {(s.replies || s.reposts || s.likes || s.views) && (
        <div className="rp-post-stats">
          {s.replies && <span><CommentIcon size={13} /> {s.replies}</span>}
          {s.reposts && <span><RepostIcon size={13} /> {s.reposts}</span>}
          {s.likes && <span><HeartIcon size={13} /> {s.likes}</span>}
          {s.views && <span><ChartIcon size={13} /> {s.views}</span>}
        </div>
      )}
    </article>
  );
};

const Navbar = ({ theme, onToggle }) => {
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const f = () => {
      const y = Math.max(window.scrollY, 0);
      if (y < 24) setCompact(false);
      else if (y - last > 6) setCompact(true);
      else if (last - y > 6) setCompact(false);
      if (y < 24 || Math.abs(y - last) > 6) last = y;
    };
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    navLinks.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <div className="rp-nav-wrap">
      <nav className="rp-nav" data-compact={compact && !open} aria-label="Primary">
        <a href="#top" className="rp-brand" aria-label="Ritesh Patel, back to top">
          <img src="/logo.png" alt="" />
          <span>Ritesh Patel</span>
        </a>
        <div className="rp-nav-links">
          {navLinks.map((l) => (
            <a key={l.id} href={"#" + l.id} data-active={active === l.id} aria-current={active === l.id ? "true" : undefined}>
              {l.label}
            </a>
          ))}
        </div>
        <button className="rp-icon-btn" onClick={onToggle} aria-label="Toggle light and dark theme">
          {theme === "light" ? <MoonIcon size={16} /> : <SunIcon size={16} />}
        </button>
        <button className="rp-icon-btn rp-burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          <span data-open={open} />
        </button>
      </nav>
      {open && (
        <div className="rp-sheet">
          {navLinks.map((l) => (
            <a key={l.id} href={"#" + l.id} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </div>
      )}
    </div>
  );
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Instrument+Sans:wght@400;500;600&display=swap');
html{scroll-behavior:smooth}
.rp-root{--bg:#FFFFFF;--surface:#FFFFFF;--ink:#000000;--muted:#595959;--line:rgba(0,0,0,.14);--link:#000000;--glow:rgba(0,0,0,.18);
font-family:'Instrument Sans',system-ui,sans-serif;background:var(--bg);color:var(--ink);min-height:100vh;font-size:16px;line-height:1.6;transition:background .3s,color .3s}
.rp-root[data-theme=dark]{--bg:#000000;--surface:#0D0D0D;--ink:#FFFFFF;--muted:#A3A3A3;--line:rgba(255,255,255,.16);--link:#FFFFFF;--glow:rgba(255,255,255,.12)}
.rp-root *{box-sizing:border-box}.rp-root a{color:inherit;text-decoration:none}
.rp-root :focus-visible{outline:2px solid var(--link);outline-offset:3px;border-radius:6px}
.rp-root h1,.rp-root h2,.rp-root h3{font-family:'Bricolage Grotesque',sans-serif;margin:0;letter-spacing:-.03em;line-height:1}
.rp-root p,.rp-root ul,.rp-root dl,.rp-root dd{margin:0;padding:0}.rp-root ul{list-style:none}
.rp-wrap{max-width:1180px;margin:0 auto;padding:0 24px}
.rp-section{padding:88px 0 0;scroll-margin-top:70px}
.rp-section>h2,.rp-wrap>h2{font-size:clamp(34px,5vw,56px);font-weight:700;margin-bottom:40px}
/* nav */
.rp-nav-wrap{position:fixed;top:14px;left:0;right:0;z-index:50;display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:none}
.rp-nav{pointer-events:auto;display:flex;align-items:center;gap:6px;width:min(860px,calc(100% - 24px));padding:8px 10px 8px 12px;border-radius:18px;background:color-mix(in srgb,var(--surface) 82%,transparent);backdrop-filter:blur(16px) saturate(1.4);-webkit-backdrop-filter:blur(16px) saturate(1.4);border:1px solid var(--line);box-shadow:0 10px 30px rgba(0,0,0,.08);transition:width .45s cubic-bezier(.65,0,.35,1),padding .45s}
.rp-nav[data-compact=true]{width:min(560px,calc(100% - 24px));padding:5px 8px 5px 8px}
.rp-brand{display:flex;align-items:center;gap:10px;font-family:'Bricolage Grotesque',sans-serif;font-weight:700;font-size:16px;letter-spacing:-.01em;flex-shrink:0}
.rp-brand img{width:34px;height:34px;object-fit:cover;border-radius:50%;transition:width .4s,height .4s}
.rp-brand span{max-width:140px;overflow:hidden;white-space:nowrap;transition:max-width .4s,opacity .25s}
.rp-nav[data-compact=true] .rp-brand img{width:28px;height:28px}
.rp-nav[data-compact=true] .rp-brand span{max-width:0;opacity:0}
.rp-nav-links{flex:1;display:flex;justify-content:center;gap:2px}
.rp-nav-links a{font-size:14px;font-weight:500;padding:6px 12px;border-radius:10px;color:var(--muted);transition:color .2s,background .2s}
.rp-nav-links a:hover{color:var(--ink)}
.rp-nav-links a[data-active=true]{color:var(--link);background:color-mix(in srgb,var(--link) 12%,transparent)}
.rp-icon-btn{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;border:0;background:transparent;color:var(--ink);cursor:pointer;flex-shrink:0;transition:background .2s}
.rp-icon-btn:hover{background:color-mix(in srgb,var(--link) 12%,transparent)}
.rp-burger{display:none}.rp-burger span{width:16px;height:2px;background:currentColor;position:relative;border-radius:2px;transition:background .2s}
.rp-burger span::before,.rp-burger span::after{content:"";position:absolute;left:0;width:16px;height:2px;background:currentColor;border-radius:2px;transition:transform .25s}
.rp-burger span::before{top:-5px}.rp-burger span::after{top:5px}
.rp-burger span[data-open=true]{background:transparent}.rp-burger span[data-open=true]::before{transform:translateY(5px) rotate(45deg)}.rp-burger span[data-open=true]::after{transform:translateY(-5px) rotate(-45deg)}
.rp-sheet{pointer-events:auto;width:min(860px,calc(100% - 24px));display:flex;flex-direction:column;padding:8px;border-radius:18px;background:var(--surface);border:1px solid var(--line);box-shadow:0 16px 40px rgba(0,0,0,.14)}
.rp-sheet a{padding:12px 14px;border-radius:10px;font-weight:500}.rp-sheet a:hover{background:color-mix(in srgb,var(--link) 10%,transparent)}
@media(max-width:760px){.rp-nav-links{display:none}.rp-burger{display:inline-flex}.rp-nav{justify-content:space-between}.rp-nav>.rp-icon-btn:nth-of-type(1){margin-left:auto}}
/* hero */
.rp-hero{display:grid;grid-template-columns:1fr;gap:48px;align-items:center;min-height:min(80vh,760px);padding-top:120px}
.rp-hero h1{font-size:clamp(68px,12vw,164px);font-weight:800;line-height:.86;letter-spacing:-.05em}
.rp-lead{font-size:clamp(18px,2.1vw,23px);line-height:1.5;max-width:30em;margin-top:28px;color:var(--muted)}
.rp-lead b{color:var(--ink);font-weight:600}
.rp-cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}
.rp-btn{display:inline-flex;align-items:center;gap:8px;padding:13px 22px;border-radius:12px;font-weight:600;font-size:15px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;font-family:inherit;transition:transform .2s,box-shadow .2s}
.rp-btn:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(0,0,0,.14)}
.rp-root .rp-btn-primary{background:var(--ink);border-color:var(--ink);color:var(--bg)}
.rp-social{display:flex;gap:6px;margin-top:22px}.rp-social a{width:40px;height:40px;display:grid;place-items:center;border-radius:12px;color:var(--muted);transition:color .2s,background .2s}.rp-social a:hover{color:var(--ink);background:color-mix(in srgb,var(--link) 12%,transparent)}
.rp-facts{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:56px;padding-top:24px;border-top:1px solid var(--line)}
.rp-facts dt{font-size:14px;color:var(--muted)}.rp-facts dd{font-weight:600;font-size:17px;margin-top:2px}.rp-facts dd small{display:block;font-weight:400;font-size:14px;color:var(--muted)}
@media(max-width:860px){.rp-hero{min-height:0;padding-top:112px}.rp-facts{grid-template-columns:1fr;gap:16px}}
/* projects */
.rp-project{display:flex;flex-direction:column;gap:24px;padding:36px 0;border-top:1px solid var(--line)}
.rp-meta{font-size:14px;color:var(--muted)}
.rp-project h3{font-size:clamp(34px,4vw,52px);font-weight:700;margin:10px 0 8px}
.rp-sub{font-size:18px;font-weight:500;line-height:1.35}
.rp-link{display:inline-flex;align-items:center;gap:5px;margin-top:14px;color:var(--link)!important;font-weight:600;font-size:15px;border-bottom:1px solid transparent}.rp-link:hover{border-color:currentColor}
.rp-stack{display:flex;flex-wrap:wrap;gap:4px 16px;margin-top:20px;font-size:14px;color:var(--muted)}
.rp-stack li+li::before{content:"/";margin-right:16px;opacity:.5}
.rp-metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:20px 28px}
.rp-metric{display:flex;flex-direction:column;gap:6px}
.rp-metric span{color:var(--muted);font-size:14px}
.rp-metric b{font-family:'Bricolage Grotesque',sans-serif;font-size:28px;font-weight:700;letter-spacing:-.02em;line-height:1.1}
.rp-more{display:inline-flex;align-items:center;gap:10px;margin-top:28px;padding:0;border:0;background:none;font:600 15px 'Instrument Sans',sans-serif;color:var(--link);cursor:pointer}
.rp-chev{width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translateY(-2px);transition:transform .25s}.rp-chev[data-open=true]{transform:rotate(-135deg) translateY(-2px)}
.rp-points{overflow:hidden;display:flex;flex-direction:column;gap:14px}
.rp-points li{position:relative;padding-left:20px;font-size:15.5px;line-height:1.65;color:var(--muted)}
.rp-points li:first-child{margin-top:20px}
.rp-points li::before{content:"";position:absolute;left:0;top:.7em;width:8px;height:2px;background:var(--ink)}
/* work + feed split */
.rp-split{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:48px;align-items:start}
.rp-split-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:28px;min-height:56px}
.rp-split-head h2{font-size:clamp(34px,4.5vw,52px);font-weight:700}
.rp-side{border-left:1px solid var(--line);padding-left:48px;scroll-margin-top:90px}
@media(max-width:980px){.rp-split{grid-template-columns:1fr;gap:64px}.rp-side{border-left:0;padding-left:0}}
/* background */
.rp-two{display:grid;grid-template-columns:1fr 1fr;gap:56px}
.rp-two h3{font-size:24px;font-weight:700;margin-bottom:24px}
.rp-entry+.rp-entry{margin-top:22px;padding-top:22px;border-top:1px solid var(--line)}
.rp-entry h4{font-family:'Bricolage Grotesque',sans-serif;font-size:19px;margin:0;font-weight:600}
.rp-entry p{color:var(--muted);font-size:15px}.rp-entry .rp-when{font-size:14px;margin-top:2px}
.rp-entry ul{margin-top:14px;display:flex;flex-direction:column;gap:10px}.rp-entry li{font-size:15px;line-height:1.65}
.rp-edu{display:flex;justify-content:space-between;gap:16px}.rp-edu b{font-weight:600;white-space:nowrap}
.rp-cert{display:flex;gap:12px;align-items:flex-start;margin-top:32px;padding:16px;border-radius:14px;background:var(--surface);border:1px solid var(--line);font-size:15px}
.rp-cert svg{color:var(--link);flex-shrink:0;margin-top:3px}.rp-cert small{display:block;color:var(--muted);font-size:14px}
@media(max-width:860px){.rp-two{grid-template-columns:1fr;gap:48px}}
/* skills */
.rp-skill{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,9fr);gap:24px;padding:22px 0;border-top:1px solid var(--line)}
.rp-skill h3{font-size:18px;font-weight:600;letter-spacing:-.01em;line-height:1.3}
.rp-skill ul{display:flex;flex-wrap:wrap;gap:6px 22px;font-size:clamp(18px,2.2vw,24px);font-weight:500;letter-spacing:-.01em}
.rp-skill li{transition:color .2s}.rp-skill li:hover{color:var(--link)}
@media(max-width:700px){.rp-skill{grid-template-columns:1fr;gap:10px}}
/* activity */
.rp-activity{padding:28px;border-radius:20px;background:var(--surface);border:1px solid var(--line);overflow-x:auto}
.rp-activity text{fill:var(--muted)!important;font-family:'Instrument Sans',sans-serif!important}
.rp-activity>div{display:flex;justify-content:center;min-width:fit-content}
/* feed */
.rp-feed{display:flex;flex-direction:column;gap:20px}
.rp-post{padding:20px;border-radius:20px;background:var(--surface);border:1px solid var(--line)}
.rp-post-head{display:flex;align-items:center;gap:12px}.rp-post-head>div{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.3}.rp-post-head b{font-weight:600;display:inline-flex;align-items:center;gap:4px}.rp-post-head b svg{flex-shrink:0}.rp-post-head span{font-size:13px;color:var(--muted)}
.rp-post-av{width:40px;height:40px;object-fit:cover;border-radius:50%}
.rp-post-text{margin-top:14px;font-size:17px;line-height:1.5}
.rp-post-img{display:block;width:100%;height:auto;margin-top:14px;border-radius:12px;border:1px solid var(--line)}
.rp-post-link{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:14px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);transition:border-color .2s}.rp-post-link:hover{border-color:var(--link)}
.rp-post-link b{display:block;font-size:14.5px;font-weight:600;line-height:1.35}.rp-post-link small{color:var(--link);font-size:13px}
.rp-post-stats{display:flex;flex-wrap:wrap;gap:8px 22px;margin-top:16px;font-size:13px;color:var(--muted)}.rp-post-stats span{display:inline-flex;align-items:center;gap:6px}
/* contact */
.rp-contact{margin-top:104px;padding:72px 0 28px;border-top:1px solid var(--line);scroll-margin-top:40px}
.rp-contact h2{font-size:clamp(40px,7.5vw,104px);font-weight:800;letter-spacing:-.045em;line-height:.92;max-width:11em}
.rp-contact-row{display:flex;flex-wrap:wrap;gap:12px 28px;margin-top:36px;color:var(--muted);font-size:15px}.rp-contact-row span,.rp-contact-row a{display:inline-flex;align-items:center;gap:8px}.rp-contact-row a:hover{color:var(--ink)}
.rp-foot{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:72px;font-size:14px;color:var(--muted)}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.rp-root *{transition:none!important}}
`;

const EMAIL = "riteshpatel1884@gmail.com";

export default function Portfolio() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("rp-theme") || "light"; } catch { return "light"; }
  });
  const [copied, setCopied] = useState(false);

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    try { localStorage.setItem("rp-theme", next); } catch { /* storage unavailable */ }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
  };

  return (
    <div className="rp-root" data-theme={theme} id="top">
      <style>{css}</style>
      <Navbar theme={theme} onToggle={toggle} />

      <div className="rp-wrap">
        <motion.header className="rp-hero" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}>
          <div>
            <h1>Ritesh<br />Patel</h1>
            <p className="rp-lead">
              AI engineer building <b>retrieval systems and agents</b>, and the evaluation that shows whether they hold up outside a demo.
            </p>
            <div className="rp-cta">
              <a className="rp-btn rp-btn-primary" href="#work">See my work</a>
              <a className="rp-btn" href={"mailto:" + EMAIL}><MailIcon size={16} /> Email me</a>
            </div>
            <div className="rp-social">
              <a href="https://github.com/riteshpatel1884" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon size={20} /></a>
              <a href="https://linkedin.com/in/riteshpatel1884" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon size={20} /></a>
              <a href={X_PROFILE} target="_blank" rel="noopener noreferrer" aria-label="X"><XLogo size={18} /></a>
            </div>
          </div>
        </motion.header>

        <dl className="rp-facts">
          <div><dt>Most recent role</dt><dd>Data Analyst Intern<small>Airkrit India</small></dd></div>
          <div><dt>Studying</dt><dd>B.Tech, Computer Science<small>KIET, graduating 2027</small></dd></div>
          <div><dt>Based in</dt><dd>Ghaziabad, India<small>Open to AI engineering roles</small></dd></div>
        </dl>

        <section className="rp-section" id="work">
          <div className="rp-split">
            <div>
              <div className="rp-split-head"><h2>Selected work</h2></div>
              {projects.map((p) => <Project key={p.title} p={p} />)}
            </div>
            <aside className="rp-side" id="feed">
              <div className="rp-split-head">
                <h2>Feed</h2>
                <a className="rp-btn" href={X_PROFILE} target="_blank" rel="noopener noreferrer"><XLogo size={13} /> Follow, 4.8K followers</a>
              </div>
              <div className="rp-feed">{feedPosts.map((p) => <FeedCard key={p.id} post={p} />)}</div>
            </aside>
          </div>
        </section>

        <section className="rp-section" id="background">
          <h2>Background</h2>
          <div className="rp-two">
            <div>
              <h3>Experience</h3>
              {experience.map((e) => (
                <div className="rp-entry" key={e.company}>
                  <h4>{e.role}, {e.company}</h4>
                  <p className="rp-when">{e.date}</p>
                  <ul>{e.points.map((pt, i) => <li key={i}>{pt}</li>)}</ul>
                </div>
              ))}
            </div>
            <div>
              <h3>Education</h3>
              {education.map((e) => (
                <div className="rp-entry" key={e.degree}>
                  <div className="rp-edu"><h4>{e.degree}</h4><b>{e.score}</b></div>
                  <p>{e.school}</p>
                  <p className="rp-when">{e.year}</p>
                </div>
              ))}
              {certifications.map((c) => (
                <div className="rp-cert" key={c.title}>
                  <AwardIcon size={18} />
                  <div>{c.title}<small>{c.date}</small></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rp-section" id="skills">
          <h2>Skills</h2>
          {skillGroups.map((g) => (
            <div className="rp-skill" key={g.label}>
              <h3>{g.label}</h3>
              <ul>{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </section>

        <section className="rp-section" id="activity">
          <h2>GitHub activity</h2>
          <div className="rp-activity">
            <GitHubCalendar
              username="riteshpatel1884"
              colorScheme={theme}
              theme={{
                light: ["#EBEBEB", "#BDBDBD", "#8A8A8A", "#4D4D4D", "#000000"],
                dark: ["#1A1A1A", "#4D4D4D", "#808080", "#B8B8B8", "#FFFFFF"],
              }}
              fontSize={13}
              blockSize={12}
              blockMargin={3}
            />
          </div>
        </section>

        <section className="rp-contact" id="contact">
          <h2>Have a role or a project in mind? Write to me.</h2>
          <div className="rp-cta" style={{ marginTop: 36 }}>
            <a className="rp-btn rp-btn-primary" href={"https://mail.google.com/mail/u/0/?fs=1&tf=cm&to=" + EMAIL} target="_blank" rel="noopener noreferrer"><MailIcon size={16} /> {EMAIL}</a>
            <button className="rp-btn" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy address"}</button>
          </div>
          <div className="rp-contact-row">
            <span><PinIcon size={15} /> Ghaziabad, India</span>
            <a href="tel:+918858295418"><PhoneIcon size={15} /> +91 8858295418</a>
          </div>
          <footer className="rp-foot"><span>© 2026 Ritesh Patel</span><span>Built with React and Framer Motion</span></footer>
        </section>
      </div>
    </div>
  );
}