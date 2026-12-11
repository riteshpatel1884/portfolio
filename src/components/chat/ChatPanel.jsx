import React, { useEffect, useRef, useState } from "react";
import * as I from "../icons";
import { Avatar, go } from "../shared";
import { STARTERS, shortLabel } from "./engine";

/* One button under a message: a link, an in-site jump, or "copy to clipboard". */
function Action({ a }) {
  const [done, setDone] = useState(false);
  if (a.copy) {
    const copy = async () => {
      try { await navigator.clipboard.writeText(a.copy); setDone(true); setTimeout(() => setDone(false), 1800); } catch { /* clipboard blocked */ }
    };
    return <button className="act" onClick={copy} aria-live="polite">{done ? <I.CheckIcon size={14} /> : <I.CopyIcon size={14} />}{done ? "Copied" : a.label}</button>;
  }
  if (a.go) return <button className="act" onClick={() => go(a.go)}>{a.label}<I.ArrowUpRightIcon size={13} /></button>;
  return (
    <a className="act" href={a.href} {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(a.download ? { download: typeof a.download === "string" ? a.download : "" } : {})}>
      {a.download && <I.DownloadIcon size={14} />}{a.label}{a.external && <I.ArrowUpRightIcon size={13} />}
    </a>
  );
}

function Message({ m }) {
  if (m.role === "me") return <div className="row" data-me="true"><p className="bubble" data-me="true">{m.text}</p></div>;
  return (
    <div className="row">
      <Avatar size={28} />
      <div className="msg">
        <p className="bubble">{m.text}</p>
        {m.facts?.length > 0 && (
          <dl className="facts">{m.facts.map((f) => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}</dl>
        )}
        {m.actions?.length > 0 && <div className="acts">{m.actions.map((a) => <Action key={a.label} a={a} />)}</div>}
      </div>
    </div>
  );
}

const Typing = () => (
  <div className="row" role="status" aria-label="Writing a reply">
    <Avatar size={28} />
    <p className="bubble typing"><i /><i /><i /></p>
  </div>
);

/* true on phone-width screens */
function usePhone() {
  const q = "(max-width: 639px)";
  const get = () => typeof window !== "undefined" && window.matchMedia ? window.matchMedia(q).matches : false;
  const [phone, setPhone] = useState(get);
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia(q);
    const on = () => setPhone(mq.matches);
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return phone;
}

export default function ChatPanel({ chat }) {
  const { threads, active, typing, send, newThread, select, remove } = chat;
  const [text, setText] = useState("");
  const [listOpen, setListOpen] = useState(false);
  const phone = usePhone();
  const label = (q) => (phone ? shortLabel(q) : q);
  const log = useRef(null);
  const last = active.messages[active.messages.length - 1];
  const chips = !typing && last?.role === "bot" ? last.chips || [] : [];
  const empty = active.messages.length === 0;

  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [active.id, active.messages.length, typing]);

  const submit = (e) => { e.preventDefault(); if (!text.trim() || typing) return; send(text); setText(""); };
  const pick = (id) => { select(id); setListOpen(false); };

  return (
    <section className="card chatbox" aria-label="Chat with Ritesh">
      <aside className="threads" data-open={listOpen} aria-label="Your conversations">
        <div className="threads-head">
          <h2>Chats</h2>
          <button className="round" onClick={() => setListOpen(false)} aria-label="Close chat list"><I.CloseIcon size={18} /></button>
        </div>
        <button className="btn btn-accent new" onClick={() => { newThread(); setListOpen(false); }}><I.PlusIcon size={16} /> New chat</button>
        <ul>
          {threads.map((t) => (
            <li key={t.id} data-active={t.id === active.id}>
              <button className="pick" onClick={() => pick(t.id)} aria-current={t.id === active.id ? "true" : undefined}>
                <b>{t.title}</b>
                <small>{t.messages.length ? Math.ceil(t.messages.length / 2) + (t.messages.length <= 2 ? " question" : " questions") : "Empty"}</small>
              </button>
              <button className="round del" onClick={() => remove(t.id)} aria-label={"Delete chat " + t.title}><I.TrashIcon size={16} /></button>
            </li>
          ))}
        </ul>
      </aside>

      <div className="convo">
        <div className="convo-head">
          <button className="round list-toggle" onClick={() => setListOpen(true)} aria-label="Show all chats"><I.ListIcon size={19} /></button>
          <div><b>{empty ? "Ask Ritesh" : active.title}</b><small>Answers come from my real portfolio</small></div>
          <button className="btn new-inline" onClick={newThread} disabled={empty}><I.PlusIcon size={15} /> New</button>
        </div>

        <div className="log" ref={log} role="log" aria-live="polite">
          {empty ? (
            <div className="welcome">
              <Avatar size={64} />
              <h2>Ask me anything</h2>
              <p className="muted">Start with a question below. You can keep asking follow-ups and I'll remember what we were talking about.</p>
              <div className="starters">{STARTERS.map((q) => <button key={q} onClick={() => send(q)} aria-label={q}>{label(q)}</button>)}</div>
            </div>
          ) : (
            <>
              {active.messages.map((m) => <Message key={m.id} m={m} />)}
              {typing && <Typing />}
            </>
          )}
        </div>

        {chips.length > 0 && (
          <div className="chips" aria-label="Suggested follow-ups">
            {chips.map((c) => <button key={c} onClick={() => send(c)} aria-label={c}>{label(c)}</button>)}
          </div>
        )}

        <form className="composer" onSubmit={submit}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder={phone ? "Ask me anything" : empty ? "Ask about my resume, projects or contact" : "Ask a follow-up"} aria-label="Your question" enterKeyHint="send" autoComplete="off" />
          <button className="send" disabled={!text.trim() || typing} aria-label="Send"><I.SendIcon size={18} /></button>
        </form>
      </div>
    </section>
  );
}
