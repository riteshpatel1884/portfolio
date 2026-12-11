import { projects, experience } from "./data";

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&");

/* Skills people may type differently from how they are listed in data.js. */
const ALIASES = {
  "Generative AI": /gen ?ai|generative/i,
  "LLMs": /\bllms?\b/i,
  "AI Agents": /\bagent/i,
  "Embeddings": /embedding/i,
  "Vector Search": /vector/i,
  "Model Evaluation": /\bevals?\b|evaluat/i,
  "Hugging Face": /hugging ?face/i,
  "JavaScript": /\bjavascript\b|\bjs\b/i,
  "Data Structures & Algorithms": /\bdsa\b|data structures|algorithms/i,
  "REST APIs": /\brest\b/i,
  "Next.js": /next\.?js/i,
  "CI/CD": /ci ?\/? ?cd/i,
  "PostgreSQL": /postgres(ql)?/i,
  "OOP": /\boop\b|object[- ]oriented/i,
};

export const skillRegex = (name) =>
  ALIASES[name] || new RegExp("(^|[^a-z0-9])" + esc(name) + "s?(?![a-z0-9])", "i");

/* Where a skill appears, matched against your own tech lists and bullet points. */
export const usedIn = (skill) => {
  const re = skillRegex(skill);
  return [
    ...projects.filter((p) => re.test([...p.tech, ...p.points, p.subtitle].join(" "))).map((p) => ({ name: p.title, to: "projects/" + p.title })),
    ...experience.filter((e) => re.test([...e.tech, ...e.points].join(" "))).map((e) => ({ name: e.company, to: "experience" })),
  ];
};
