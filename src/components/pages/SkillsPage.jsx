import React, { useState } from "react";
import { skillGroups, projects, experience } from "../data";
import { go } from "../shared";

/* Where a skill appears, matched against your own tech lists and bullet points. */
const usedIn = (skill) => {
  const word = new RegExp("(^|[^a-z])" + skill.replace(/s$/, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?($|[^a-z])", "i");
  return [
    ...projects.filter((p) => word.test([...p.tech, ...p.points, p.subtitle].join(" "))).map((p) => ({ name: p.title, to: "projects/" + p.title })),
    ...experience.filter((e) => word.test([...e.tech, ...e.points].join(" "))).map((e) => ({ name: e.company, to: "experience" })),
  ];
};

export default function SkillsPage() {
  const [picked, setPicked] = useState("");
  return (
    <>
      <p className="hint muted">Tap a skill to see where I used it.</p>
      {skillGroups.map((g) => (
        <section key={g.label} className="card skills">
          <h2>{g.label}</h2>
          <div>
            {g.items.map((s) => <button key={s} aria-pressed={picked === s} onClick={() => setPicked(picked === s ? "" : s)}>{s}</button>)}
          </div>
          {g.items.includes(picked) && (
            <p className="used" role="status">
              {usedIn(picked).length ? <>Used in {usedIn(picked).map((u) => <button key={u.name} onClick={() => go(u.to)}>{u.name}</button>)}</> : picked + " is not named in a listed project yet."}
            </p>
          )}
        </section>
      ))}
    </>
  );
}
