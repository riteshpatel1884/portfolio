/* Pre-written replies for the Contact page. */
import { EMAIL, skillGroups } from "./data";

export const answers = [
  { q: "Are you open to roles?", k: /open|hir|role|job|intern|available|join/i, a: "Yes. I'm open to AI engineering roles. I'm studying B.Tech Computer Science at KIET and graduate in 2027." },
  { q: "Tell me about RAGOps", k: /ragops|rag|eval/i, a: "RAGOps is a RAG evaluation platform. It improved context relevancy from 0.11 to 0.27 and cut cost per query by 34%.", link: "https://ragops-platform.vercel.app" },
  { q: "Tell me about DataPilot", k: /datapilot|sql/i, a: "DataPilot is a text-to-SQL system that asks for clarification when a question is ambiguous. 87% SQL execution accuracy on 100+ test queries.", link: "https://datapilot-dp.vercel.app" },
  { q: "Tell me about Agenza", k: /agenza|agent/i, a: "Agenza is a research assistant with planner, researcher, writer and critic agents in LangGraph, with fallback across 3 LLM providers.", link: "https://agenza-research.vercel.app" },
  { q: "What's your tech stack?", k: /stack|skill|tech|python|tool/i, a: skillGroups.map((g) => g.label + ": " + g.items.slice(0, 5).join(", ")).join("\n") },
  { q: "Any experience?", k: /experience|work|airkrit/i, a: "Data Analyst Intern at Airkrit India, May to Aug 2026. I built pipelines over 10K+ records and cut manual reporting time by 30%." },
  { q: "How can I reach you?", k: /contact|reach|mail|phone|call|number/i, a: "Email " + EMAIL + " or call +91 8858295418.", link: "mailto:" + EMAIL },
];
