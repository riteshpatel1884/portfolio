import React, { useEffect, useRef, useState } from "react";
import * as I from "../icons";
import { EMAIL, PHONE, LINKEDIN } from "../data";
import { answers } from "../answers";
import { Ext } from "../shared";

export default function ContactPage({ about, chat, setChat }) {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const log = useRef(null);
  const asked = useRef("");

  const send = (msg, found) => {
    if (!msg.trim()) return;
    const hit = found || answers.find((x) => x.k.test(msg));
    setChat((c) => [...c, { me: true, t: msg }, hit
      ? { t: hit.a, link: hit.link }
      : { t: "I can't answer that automatically. Send it to me by email and I'll read it.", link: "mailto:" + EMAIL + "?subject=From your portfolio&body=" + encodeURIComponent(msg), cta: "Send by email" }]);
    setText("");
  };

  useEffect(() => { const el = log.current; el.scrollTop = el.scrollHeight; }, [chat]);
  useEffect(() => {
    const x = answers.find((v) => v.q === "Tell me about " + about);
    if (x && asked.current !== about) { asked.current = about; send(x.q, x); }
  }, [about]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
  };

  return (
    <>
      <div className="reach">
        <a className="card" href={"mailto:" + EMAIL}><I.MailIcon size={22} /><b>Email</b><span>{EMAIL}</span></a>
        <a className="card" href={"tel:" + PHONE.replace(/\s/g, "")}><I.PhoneIcon size={22} /><b>Call</b><span>{PHONE}</span></a>
        <Ext className="card" href={LINKEDIN}><I.LinkedinIcon size={22} /><b>LinkedIn</b><span>Connect with me</span></Ext>
      </div>
      <button className="btn" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy email address"}</button>

      <h2 className="title">Quick answers</h2>
      <div className="card chat">
        <div className="log" ref={log} aria-live="polite">
          <p className="bubble">Ask about my projects, skills or availability. These replies are pre-written.</p>
          {chat.map((m, i) => (
            <p key={i} className="bubble" data-me={!!m.me}>
              {m.t}
              {m.link && <Ext href={m.link}>{m.cta || (m.link.startsWith("mailto") ? "Write an email" : "Open live demo")}</Ext>}
            </p>
          ))}
        </div>
        <div className="asks">{answers.map((x) => <button key={x.q} onClick={() => send(x.q, x)}>{x.q}</button>)}</div>
        <form onSubmit={(e) => { e.preventDefault(); send(text); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a question" aria-label="Your question" enterKeyHint="send" />
          <button disabled={!text.trim()} aria-label="Send"><I.SendIcon size={18} /></button>
        </form>
      </div>
    </>
  );
}
