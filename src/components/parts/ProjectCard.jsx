import React, { useEffect, useState } from "react";
import * as I from "../icons";
import { results, flows } from "../data";
import { Ext, go } from "../shared";

export default function ProjectCard({ project: p, likes, toggleLike, share }) {
  const flow = flows[p.title];
  const [step, setStep] = useState(-1); // -1 means not playing
  const [open, setOpen] = useState(false);
  const playing = step >= 0 && step < flow.length;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setStep((s) => s + 1), 1300);
    return () => clearTimeout(t);
  }, [playing, step]);

  return (
    <article className="card project" id={"project-" + p.title}>
      <header>
        <div>
          <span className="chip">{p.tag}</span>
          <h2>{p.title}</h2>
          <p className="muted">{p.subtitle}, {p.date}</p>
        </div>
        <Ext href={p.href} className="btn btn-accent">Live <I.ArrowUpRightIcon size={15} /></Ext>
      </header>

      <dl className="tiles">{results[p.title].map((m) => <div key={m.l}><dd>{m.t}</dd><dt>{m.l}</dt></div>)}</dl>

      <div className="flow-head">
        <h3>How it works</h3>
        <button className="btn" onClick={() => setStep(0)} disabled={playing}>
          <I.PlayIcon size={13} /> {playing ? "Playing" : step >= 0 ? "Replay" : "Play"}
        </button>
      </div>
      <ol className="flow">
        {flow.map((f, i) => <li key={f} data-state={step < 0 || step > i ? "done" : step === i ? "now" : "wait"}><i>{i + 1}</i>{f}</li>)}
      </ol>

      {open && <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>}
      <button className="text-btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Hide details" : "Read the details"}</button>

      <footer>
        <ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        <button className="round like" data-liked={!!likes[p.title]} aria-pressed={!!likes[p.title]} aria-label="Like" onClick={() => toggleLike(p.title)}><I.HeartIcon size={19} /></button>
        <button className="round" aria-label={"Ask about " + p.title} onClick={() => go("contact/" + p.title)}><I.CommentIcon size={19} /></button>
        <button className="round" aria-label="Share" onClick={() => share(p.href)}><I.SendIcon size={18} /></button>
      </footer>
    </article>
  );
}
