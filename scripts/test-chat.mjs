// Runs scripted conversations through the chat engine. Usage: npm run test:chat
import { reply } from "../src/components/chat/engine.js";

let failures = 0;
const convo = (name, steps) => {
  console.log("\n=== " + name);
  let ctx = { topic: null, level: 0 };
  for (const [q, expectTopic, mustInclude] of steps) {
    const r = reply(q, ctx);
    ctx = r.ctx;
    const okTopic = expectTopic === undefined || r.ctx.topic === expectTopic;
    const okText = !mustInclude || (r.text + JSON.stringify(r.facts || []) + JSON.stringify(r.actions || [])).toLowerCase().includes(mustInclude.toLowerCase());
    const ok = okTopic && okText;
    if (!ok) failures++;
    console.log((ok ? "PASS " : "FAIL ") + JSON.stringify(q) + " -> topic=" + r.ctx.topic + (ok ? "" : "  (wanted topic=" + expectTopic + ", text has '" + mustInclude + "')"));
    if (!ok || process.env.VERBOSE) console.log("      " + r.text.replace(/\n/g, "\n      "));
  }
};

convo("User's own scenario: contact, then resume, then follow-ups", [
  ["How can I contact you?", "contact", "riteshpatel1884@gmail.com"],
  ["Tell me about your resume", "resume", "KIET"],
  ["what about your education", "education", "7.48"],
  ["and the GPA?", "education", "B.Tech: 7.48"],
  ["tell me more", "education", "Oracle"],
  ["tell me more", "education", "everything I have"],
]);
convo("Resume then download then contact", [
  ["Can I see your resume?", "resume", "KIET"],
  ["send me the pdf", "resume", "Download resume"],
  ["how do I reach you", "contact", "email"],
  ["what's your phone number", "contact", "8858295418"],
  ["and email?", "contact", "gmail"],
]);
convo("Project deep dive", [
  ["Tell me about RAGOps", "RAGOps", "0.11"],
  ["what were the results?", "RAGOps", "34% lower"],
  ["how does it work?", "RAGOps", "Heading-aware"],
  ["what's it built with?", "RAGOps", "Qdrant"],
  ["tell me more", "RAGOps", "controlled RAG"],
  ["is there a live link?", "RAGOps", "ragops-platform"],
  ["what about Agenza?", "Agenza", "LangGraph"],
  ["how many tests did you write?", "Agenza"],
  ["How can I contact you?", "contact", "email"],
]);
convo("Context switching out of a project", [
  ["datapilot", "DataPilot"],
  ["Are you open to roles?", "availability", "open to AI engineering"],
  ["What's your tech stack?", "skills", "Generative AI"],
  ["Where did you use Python?", "skill:Python", "Agenza"],
  ["Do you know LangGraph?", "skill:LangGraph", "Agenza"],
  ["do you know docker?", "skill:Docker", "Docker"],
  ["what's your github", "links", "github"],
]);
convo("Experience follow-ups", [
  ["What did you do at Airkrit?", "experience", "30%"],
  ["which tools did you use?", "experience", "Pandas"],
  ["tell me more", "experience", "10K+"],
]);
convo("Small talk and fallbacks", [
  ["hi", null, "walk you through"],
  ["tell me more", null],
  ["thanks!", null, "Anytime"],
  ["Will you relocate to Berlin?", null, "email"],
  ["where are you based?", "location", "Ghaziabad"],
  ["tell me about buncho", "buncho", "buncho.live"],
]);

console.log(failures ? "\n" + failures + " FAILED" : "\nAll conversations passed");
process.exit(failures ? 1 : 0);
