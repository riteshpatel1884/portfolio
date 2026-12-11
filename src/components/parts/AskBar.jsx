import React, { useState } from "react";
import * as I from "../icons";
import { Avatar } from "../shared";

const IDEAS = ["Tell me about your resume", "How can I contact you?", "What have you built?"];

/* A "what's on your mind" style box that starts a new chat thread. */
export default function AskBar({ ask }) {
  const [text, setText] = useState("");
  const submit = (q) => { if (q.trim()) { ask(q); setText(""); } };
  return (
    <section className="card askbar" aria-label="Ask me a question">
      <form onSubmit={(e) => { e.preventDefault(); submit(text); }}>
        <Avatar size={40} />
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask me about my work, resume or availability" aria-label="Your question" enterKeyHint="send" autoComplete="off" />
        <button className="send" disabled={!text.trim()} aria-label="Ask"><I.SendIcon size={18} /></button>
      </form>
      <div className="chips">{IDEAS.map((q) => <button key={q} onClick={() => submit(q)}>{q}</button>)}</div>
    </section>
  );
}
