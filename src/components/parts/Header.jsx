import React from "react";
import { motion } from "framer-motion";
import * as I from "../icons";
import { NAME, EMAIL } from "../data";
import { SECTIONS } from "../sections";
import { Avatar } from "../shared";

const spring = { type: "spring", stiffness: 420, damping: 34 };

/*
  Two capsules, both fully rounded on each end.
  Desktop: one floating capsule at the top with brand, tabs and actions.
  Phone:   a slim capsule at the top (brand, page name, theme) and a floating dock at the bottom.
*/
export default function Header({ page, theme, toggleTheme }) {
  const title = SECTIONS.find((s) => s.id === page).label;
  return (
    <>
      <div className="nav-wrap">
        <header className="nav">
          <a href={"#" + SECTIONS[0].id} className="brand" aria-label="Go home"><Avatar size={36} /><b>{NAME}</b></a>
          <span className="nav-title">{title}</span>

          <nav className="tabs" aria-label="Sections">
            {SECTIONS.map((s) => (
              <a key={s.id} href={"#" + s.id} aria-current={page === s.id ? "page" : undefined}>
                {page === s.id && <motion.i layoutId="tab-active" transition={spring} />}
                <span>{s.label}</span>
              </a>
            ))}
          </nav>

          <div className="nav-end">
            <button className="round" onClick={toggleTheme} aria-label="Toggle light and dark theme">
              {theme === "dark" ? <I.SunIcon size={19} /> : <I.MoonIcon size={19} />}
            </button>
            <a className="btn btn-ink hire" href={"mailto:" + EMAIL}>Hire me</a>
          </div>
        </header>
      </div>

      <nav className="dock" aria-label="Sections">
        {SECTIONS.map((s) => (
          <a key={s.id} href={"#" + s.id} aria-label={s.label} aria-current={page === s.id ? "page" : undefined}>
            {page === s.id && <motion.i layoutId="dock-active" transition={spring} />}
            <s.icon size={20} />
            <span>{s.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
