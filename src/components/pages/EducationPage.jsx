import React from "react";
import * as I from "../icons";
import { education, certifications } from "../data";

export default function EducationPage() {
  return (
    <>
      <ol className="timeline">
        {education.map((e) => (
          <li key={e.degree} className="card">
            <span className="chip">{e.year}</span>
            <h2>{e.degree}</h2>
            <p className="muted">{e.school}</p>
            <b className="score">{e.score}</b>
          </li>
        ))}
      </ol>
      <h2 className="title">Certification</h2>
      {certifications.map((c) => (
        <div key={c.title} className="card cert">
          <I.AwardIcon size={34} />
          <div><b>{c.title}</b><span className="muted">{c.date}</span></div>
        </div>
      ))}
    </>
  );
}
