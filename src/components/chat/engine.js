/*
  The chat brain. No server and no API key: every answer is built from data.js,
  so the chat can never say something your portfolio does not.

  It remembers the topic of the conversation (ctx). That is what makes
  follow-ups work:  "Tell me about your resume"  ->  "and your education?"
  ->  "what GPA?"  ->  "tell me more".

  reply(message, ctx) returns { text, facts?, actions?, chips?, ctx }.
    facts   [{ k, v }]   small label/value rows shown under the text
    actions [{ label, href | go | copy }]   buttons under the message
    chips   [string]     suggested next questions, sent as-is when tapped
*/
import {
  EMAIL, PHONE, GITHUB, LINKEDIN, X_PROFILE, SITE, RESUME_URL,
  skillGroups, experience, projects, education, certifications, results, flows,
} from "../data";
import { skillRegex, usedIn } from "../skillUsage";

/* ---------- small helpers ---------- */
/* Short button text for small screens. The full question is still what gets sent. */
const SHORT = {
  "tell me about your resume": "Resume",
  "how can i contact you?": "Contact",
  "are you open to roles?": "Open to roles?",
  "what have you built?": "Projects",
  "what's your tech stack?": "Tech stack",
  "what were the results?": "Results",
  "how does it work?": "How it works",
  "what's it built with?": "Built with",
  "tell me about your education": "Education",
  "any certifications?": "Certificates",
  "what's your gpa?": "GPA",
  "what's your email?": "Email",
  "what's your phone number?": "Phone",
  "what tools did you use there?": "Tools used",
  "walk me through your projects": "Projects",
  "tell me more": "More",
};
export const shortLabel = (q) => {
  const k = q.toLowerCase().replace(/\s+/g, " ").trim();
  if (SHORT[k]) return SHORT[k];
  let m;
  if ((m = q.match(/^tell me about (.+)$/i))) return m[1];
  if ((m = q.match(/^what did you do at (.+?)\??$/i))) return "Role at " + m[1];
  if ((m = q.match(/^where did you use (.+?)\??$/i))) return m[1] + " usage";
  if ((m = q.match(/^do you know (.+?)\??$/i))) return m[1] + "?";
  const words = q.replace(/\?$/, "").split(" ");
  return words.length > 3 ? words.slice(0, 3).join(" ") + "…" : q;
};

const norm = (s) => s.toLowerCase().replace(/\s+/g, " ").trim();
const list = (a) => (a.length <= 1 ? a[0] || "" : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);
const host = (u) => u.replace(/^https?:\/\//, "");
const YOUR = /\b(your|yours)\b/;

export const STARTERS = [
  "Tell me about your resume",
  "How can I contact you?",
  "Are you open to roles?",
  "What have you built?",
  "What's your tech stack?",
];

const ACT = {
  email: { label: "Write an email", href: "mailto:" + EMAIL },
  copy: { label: "Copy email", copy: EMAIL },
  call: { label: "Call me", href: "tel:" + PHONE.replace(/\s/g, "") },
  linkedin: { label: "LinkedIn", href: LINKEDIN, external: true },
  github: { label: "GitHub", href: GITHUB, external: true },
  x: { label: "X profile", href: X_PROFILE, external: true },
  site: { label: "Visit " + host(SITE), href: SITE, external: true },
  resume: { label: "Download resume", href: RESUME_URL, download: "Ritesh_Patel_Resume.pdf" },
};
const projectLink = (p) => ({ label: "Open " + p.title, href: p.href, external: true });
const goTo = (label, to) => ({ label, go: to });

/* ---------- project topics (built from data.js) ---------- */
const INTRO = {
  RAGOps: "RAGOps is a platform for evaluating and optimizing RAG pipelines. It improved context relevancy from 0.11 to 0.27 and cut cost per query by 34%.",
  DataPilot: "DataPilot is a text-to-SQL system that asks for clarification when a question is ambiguous. It reached 87% SQL execution accuracy on 100+ test queries.",
  Agenza: "Agenza is a research assistant built from four agents (planner, researcher, writer and critic) in LangGraph, with fallback across 3 LLM providers.",
};
const PROJECT_NAME = {
  RAGOps: /rag ?ops/,
  DataPilot: /data ?pilot/,
  Agenza: /agenza/,
};

const projectChips = (p, skip) => {
  const qs = [["results", "What were the results?"], ["how", "How does it work?"], ["tech", "What's it built with?"]]
    .filter(([k]) => k !== skip).map(([, q]) => q);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return [...qs, "Tell me about " + next.title].slice(0, 3);
};

const projectTopic = (p, i) => ({
  id: p.title, name: p.title, named: true,
  re: PROJECT_NAME[p.title] || new RegExp("\\b" + p.title.toLowerCase() + "\\b"),
  first: () => ({
    text: INTRO[p.title] || p.subtitle + ".",
    actions: [projectLink(p), goTo("See the full card", "projects/" + p.title)],
    chips: projectChips(p),
  }),
  subs: [
    {
      re: /result|metric|number|accura|improv|perform|score|cost|relevan|faithful|benchmark|how (good|well)|impact|outcome/,
      reply: () => ({ text: "The headline numbers for " + p.title + ":", facts: (results[p.title] || []).map((r) => ({ k: r.l, v: r.t })), chips: projectChips(p, "results") }),
    },
    {
      re: /how (does|did|is|was) (it|this|that|the)|\bwork(s|ing)?\b|flow|pipeline|architect|steps?\b|process|under the hood/,
      reply: () => ({ text: "How " + p.title + " works:\n" + (flows[p.title] || []).map((s, n) => (n + 1) + ". " + s).join("\n"), chips: projectChips(p, "how") }),
    },
    {
      re: /tech|stack|tool|framework|librar|built (with|using|on)|made (with|using)|language|written in|use[sd]?\b/,
      reply: () => ({ text: p.title + " is built with " + list(p.tech) + ".", chips: projectChips(p, "tech") }),
    },
    {
      re: /\b(link|demo|live|url|visit|try|deployed|website)\b/,
      reply: () => ({ text: p.title + " is live at " + p.link + ".", actions: [projectLink(p)], chips: projectChips(p) }),
    },
  ],
  more: p.points.map((pt) => () => ({ text: pt, actions: [projectLink(p)], chips: projectChips(p) })),
});

/* ---------- skill topics (one per skill in data.js) ---------- */
const SKILLS = skillGroups.flatMap((g) => g.items.map((name) => ({ name, group: g.label, re: skillRegex(name) })));
const skillTopic = (s) => ({
  id: "skill:" + s.name, name: s.name, named: true, re: s.re, subs: [], more: [],
  first: () => {
    const used = usedIn(s.name);
    return used.length
      ? {
          text: "Yes. I've used " + s.name + " in " + list(used.map((u) => u.name)) + ".",
          actions: used.map((u) => goTo("See " + u.name, u.to)),
          chips: ["What's your tech stack?", "What have you built?", "Tell me about your resume"],
        }
      : {
          text: s.name + " is on my skills list, but I haven't named it in a project here yet. Ask me by email if you want specifics.",
          actions: [ACT.email],
          chips: ["What's your tech stack?", "What have you built?"],
        };
  },
});
const SKILL_TOPICS = SKILLS.map(skillTopic);

/* ---------- general topics ---------- */
const exp = experience[0];
const cert = certifications[0];

const GENERAL = [
  {
    id: "contact", name: "contact",
    re: /\b(contact|reach|e-?mail|mail|phone|call|number|whatsapp|mobile|message you|talk to|speak to|get in touch|connect)\b/,
    first: () => ({
      text: "Email is the fastest way to reach me. Phone and LinkedIn work too.",
      facts: [{ k: "Email", v: EMAIL }, { k: "Phone", v: PHONE }],
      actions: [ACT.email, ACT.call, ACT.linkedin],
      chips: ["Are you open to roles?", "Tell me about your resume", "What have you built?"],
    }),
    subs: [
      { re: /e-?mail|mail/, reply: () => ({ text: "My email is " + EMAIL + ".", actions: [ACT.email, ACT.copy], chips: ["What's your phone number?", "Tell me about your resume"] }) },
      { re: /phone|call|number|whatsapp|mobile/, reply: () => ({ text: "You can call me on " + PHONE + ".", actions: [ACT.call], chips: ["What's your email?", "Tell me about your resume"] }) },
      { re: /linkedin|connect/, reply: () => ({ text: "Connect with me on LinkedIn, or find the same details on my profile.", actions: [ACT.linkedin], chips: ["What's your email?", "Tell me about your resume"] }) },
    ],
    more: [],
  },
  {
    id: "resume", name: "resume",
    re: /\b(resume|cv|curriculum|background|about (you|yourself|ritesh)|who (are|is)|introduce|yourself|profile summary|summary|overview)\b/,
    first: () => ({
      text: "I'm an AI engineer who builds retrieval systems and agents, and the evaluation that shows whether they hold up. I'm finishing a B.Tech in Computer Science at KIET in 2027.",
      facts: [
        { k: "Education", v: education[0].degree + ", " + education[0].score },
        { k: "Experience", v: exp.role + ", " + exp.company },
        { k: "Projects", v: list(projects.map((p) => p.title)) },
        { k: "Certification", v: cert.title.replace("Oracle Cloud Infrastructure 2025 Certified ", "Oracle ") },
      ],
      actions: [ACT.resume],
      chips: ["Tell me about your education", "What did you do at " + exp.company + "?", "Walk me through your projects"],
    }),
    subs: [
      { re: /download|pdf|file|attach|send|copy|get (it|the)/, reply: () => ({ text: "Here's my resume as a PDF.", actions: [ACT.resume, ACT.email], chips: ["How can I contact you?", "What have you built?"] }) },
    ],
    more: [
      () => ({
        text: "The numbers on my resume:\n" + projects.map((p) => "• " + p.title + ": " + results[p.title][0].l.toLowerCase() + " " + results[p.title][0].t).join("\n") + "\n• " + exp.company + ": 30% less manual reporting time",
        actions: [ACT.resume],
        chips: ["Tell me about your education", "What's your tech stack?", "How can I contact you?"],
      }),
    ],
  },
  {
    id: "availability", name: "availability",
    re: /\b(open to|available|availability|hiring|hire|hirable|looking for|opportunit\w*|job|jobs|role|roles|position|vacanc\w*)\b/,
    first: () => ({
      text: "Yes. I'm open to AI engineering roles. I graduate in 2027 and I've already done one internship (" + exp.company + ", " + exp.date.replace(" — ", " to ") + ").",
      actions: [{ label: "Email me about a role", href: "mailto:" + EMAIL + "?subject=" + encodeURIComponent("A role for you"), }, ACT.resume],
      chips: ["Tell me about your resume", "How can I contact you?", "What have you built?"],
    }),
    subs: [],
    more: [],
  },
  {
    id: "experience", name: "experience",
    re: /\b(experience|airkrit|intern|internship|worked|work history|employment|data analyst|company|companies|previous)\b/,
    first: () => ({
      text: "I was a " + exp.role + " at " + exp.company + " from " + exp.date.replace(" — ", " to ") + ". I built Python data pipelines over 10K+ records and automated GenAI report generation, which cut manual reporting time by 30%.",
      chips: ["What tools did you use there?", "Tell me about your resume", "What have you built?"],
    }),
    subs: [
      { re: /tool|tech|stack|librar|use[sd]?\b|language/, reply: () => ({ text: "At " + exp.company + " I worked with " + list(exp.tech) + ".", chips: ["Tell me more", "What have you built?"] }) },
    ],
    more: [() => ({ text: exp.points.map((x) => "• " + x).join("\n"), chips: ["What tools did you use there?", "What have you built?", "Tell me about your education"] })],
  },
  {
    id: "education", name: "education",
    re: /\b(education|study|studying|college|university|kiet|degree|b\.?tech|gpa|cgpa|graduat\w*|school|class (x|xii|10|12)|marks|percentage|qualification|academic\w*)\b/,
    first: () => ({
      text: "I'm studying " + education[0].degree + " at " + education[0].school + ", " + education[0].year.replace(" — ", " to ") + ". My GPA is " + education[0].score.replace(" GPA", "") + ".",
      facts: education.map((e) => ({ k: e.degree, v: e.school + ", " + e.year + ", " + e.score })),
      chips: ["Any certifications?", "What did you do at " + exp.company + "?", "Tell me about your resume"],
    }),
    subs: [
      { re: /gpa|cgpa|score|marks|percent|grade/, reply: () => ({ text: "B.Tech: " + education[0].score + ". Class XII (ISC): " + education[1].score + ". Class X (ICSE): " + education[2].score + ".", chips: ["Any certifications?", "Tell me about your resume"] }) },
      { re: /school|class|isc|icse|\b(12|10)(th)?\b/, reply: () => ({ text: "Class XII (ISC) 2021 to 2022 and Class X (ICSE) 2019 to 2020, both at " + education[1].school + ".", chips: ["What's your GPA?", "Any certifications?"] }) },
    ],
    more: [() => ({ ...GENERAL_BY_ID.certification.first() })],
  },
  {
    id: "certification", name: "certification",
    re: /\b(certif\w*|oracle|credential|badge)\b/,
    first: () => ({
      text: "I hold the " + cert.title + " (" + cert.date + ").",
      chips: ["Tell me about your education", "What's your tech stack?", "What have you built?"],
    }),
    subs: [],
    more: [],
  },
  {
    id: "links", name: "links",
    re: /\b(github|linkedin|twitter|socials?|social media|websites?|links|profiles?)\b/,
    first: () => ({
      text: "Here's where I build and post.",
      actions: [ACT.github, ACT.linkedin, ACT.x, ACT.site],
      chips: ["How can I contact you?", "What have you built?", "Tell me about your resume"],
    }),
    subs: [
      { re: /github/, reply: () => ({ text: "My code is on GitHub.", actions: [ACT.github], chips: ["What have you built?", "How can I contact you?"] }) },
      { re: /linkedin/, reply: () => ({ text: "Find me on LinkedIn.", actions: [ACT.linkedin], chips: ["How can I contact you?", "Tell me about your resume"] }) },
    ],
    more: [],
  },
  {
    id: "location", name: "location",
    re: /\b(where are you|where do you live|where.{0,12}based|location|located|city|country|ghaziabad)\b/,
    first: () => ({ text: "I'm based in Ghaziabad, India.", chips: ["Are you open to roles?", "How can I contact you?"] }),
    subs: [], more: [],
  },
  {
    id: "buncho", name: "buncho",
    re: /\bbuncho\b/,
    first: () => ({
      text: "buncho.live is my own site. My pinned post on X describes it as predictions and challenges for students targeting AI/ML Engineer roles.",
      actions: [ACT.site, ACT.x],
      chips: ["What have you built?", "How can I contact you?"],
    }),
    subs: [], more: [],
  },
  {
    id: "projects", name: "projects",
    re: /\b(projects?|built|build|portfolio|work samples|case stud\w*|apps?|shipped|made)\b/,
    first: () => ({
      text: "I've shipped three projects. Pick one and I'll go deeper.",
      facts: projects.map((p) => ({ k: p.title, v: p.subtitle })),
      chips: projects.map((p) => "Tell me about " + p.title),
    }),
    subs: [
      { re: /\b(link|links|demo|live|url|visit|try|deployed)\b/, reply: () => ({ text: "All three are live.", actions: projects.map(projectLink), chips: projects.map((p) => "Tell me about " + p.title) }) },
    ],
    more: [],
  },
  {
    id: "skills", name: "skills",
    re: /\b(skills?|tech stack|stack|technolog\w*|tools?|languages?|frameworks?|know|good at|strengths?|expertise|proficien\w*)\b/,
    first: () => ({
      text: "My work centers on AI and ML. Here's the stack:",
      facts: skillGroups.map((g) => ({ k: g.label, v: g.items.slice(0, 5).join(", ") })),
      chips: ["Where did you use Python?", "Do you know LangGraph?", "What have you built?"],
    }),
    subs: skillGroups.map((g) => ({
      re: new RegExp(g.label === "AI / ML" ? "\\b(ai|ml|machine)\\b" : g.label === "Languages" ? "language" : g.label === "Frameworks" ? "framework" : "cloud|database|devops|aws|docker", "i"),
      reply: () => ({ text: g.label + ": " + g.items.join(", ") + ".", chips: ["Where did you use Python?", "What have you built?"] }),
    })),
    more: [() => ({ text: "The full list:", facts: skillGroups.map((g) => ({ k: g.label, v: g.items.join(", ") })), chips: ["Where did you use Python?", "What have you built?", "Tell me about your resume"] })],
  },
];
const GENERAL_BY_ID = Object.fromEntries(GENERAL.map((t) => [t.id, t]));
const PROJECT_TOPICS = projects.map(projectTopic);
const BY_ID = Object.fromEntries([...GENERAL, ...PROJECT_TOPICS, ...SKILL_TOPICS].map((t) => [t.id, t]));

/* ---------- matching ---------- */
const GREETING = /^(hi+|hello+|hey+|yo|hola|namaste|good (morning|afternoon|evening))\b/;
const THANKS = /^(thanks|thank you|thx|ty|cheers|great|perfect|awesome|cool|nice|got it|ok thanks|okay thanks)\b/;
const MORE = /\b(more|detail|details|elaborate|expand|deeper|go on|continue|explain|anything else|what else|else)\b/;
const YES = /^(yes|yeah|yep|yup|sure|ok|okay|please|go ahead|sounds good|do it|why not)\b/;
const KNOW_VERB = /know|use|using|used|experience|skill|familiar|proficien/;

function findCandidate(msg) {
  const project = PROJECT_TOPICS.find((t) => t.re.test(msg));
  if (project) return project;

  const skill = SKILL_TOPICS.find((t) => {
    if (!t.re.test(msg)) return false;
    // "What's your GitHub?" is a link question, not a skill question.
    if (/^skill:(Git|GitHub)$/.test(t.id) && GENERAL_BY_ID.links.re.test(msg) && !KNOW_VERB.test(msg)) return false;
    return true;
  });
  if (skill) return skill;

  let best = null;
  let at = Infinity;
  for (const t of GENERAL) {
    const i = msg.search(t.re);
    if (i >= 0 && i < at) { best = t; at = i; }
  }
  return best;
}

const matchSub = (topic, msg) => topic?.subs?.find((s) => s.re.test(msg)) || null;

/* ---------- main entry ---------- */
export function reply(input, ctx = { topic: null, level: 0 }) {
  const msg = norm(input);
  const cur = ctx.topic ? BY_ID[ctx.topic] : null;
  const finish = (r, topic, level) => {
    const chips = (r.chips || STARTERS).filter((c) => norm(c) !== msg).slice(0, 3);
    return { ...r, chips, ctx: { topic: topic ? topic.id : null, level } };
  };
  const answer = (topic, sub) => (sub ? finish(sub.reply(), topic, cur && cur.id === topic.id ? ctx.level || 0 : 0) : finish(topic.first(), topic, 0));

  if (GREETING.test(msg) && msg.split(" ").length <= 4) {
    return finish({ text: "Hi! I can walk you through my resume, projects and skills, or tell you how to reach me. What would you like to know?", chips: STARTERS }, null, 0);
  }

  const cand = findCandidate(msg);
  const curSub = cur ? matchSub(cur, msg) : null;

  if (cand) {
    // A short follow-up that fits the current topic beats a loosely matched new topic,
    // unless the person is clearly asking about "you / your" something else.
    if (!cand.named && cur && curSub && cand.id !== cur.id && !YOUR.test(msg)) return answer(cur, curSub);
    return answer(cand, matchSub(cand, msg));
  }
  if (curSub) return answer(cur, curSub);

  if (MORE.test(msg) || YES.test(msg)) {
    if (!cur) return finish({ text: "Happy to. What would you like to know about?", chips: STARTERS }, null, 0);
    const level = ctx.level || 0;
    const next = cur.more?.[level];
    if (next) return finish(next(), cur, level + 1);
    return finish({
      text: "That's everything I have on " + cur.name + ". Want to look at something else?",
      chips: STARTERS.filter((c) => !new RegExp(cur.name, "i").test(c)),
    }, cur, level);
  }

  if (THANKS.test(msg)) return finish({ text: "Anytime. Want to see something else?", chips: STARTERS }, null, 0);

  return finish({
    text: "I don't have a ready answer for that one. Send it to me by email and I'll read it myself.",
    actions: [{ label: "Send by email", href: "mailto:" + EMAIL + "?subject=" + encodeURIComponent("A question from your portfolio") + "&body=" + encodeURIComponent(input) }],
    chips: STARTERS,
  }, cur, ctx.level || 0);
}
