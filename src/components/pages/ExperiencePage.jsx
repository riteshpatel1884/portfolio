import React from "react";
import { experience } from "../data";

export default function ExperiencePage() {
  return (
    <ol className="timeline">
      {experience.map((e) => (
        <li key={e.company} className="card">
          <span className="chip">{e.date}</span>
          <h2>{e.role}</h2>
          <p className="muted">{e.company}</p>
          <ul className="points">{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
          <ul className="tags">{e.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        </li>
      ))}
    </ol>
  );
}
