import React from "react";
import { motion } from "framer-motion";
import * as I from "../icons";
import { NAME, EMAIL } from "../data";
import { SECTIONS } from "../sections";
import { Avatar } from "../shared";

/* Desktop: one bar with the tabs. Phone: slim bar on top, floating dock below. */
export default function Header({ page, theme, toggleTheme }) {
  const title = SECTIONS.find((s) => s.id === page).label;
  return (
    <>
      <header className="top">
        <a href="#profile" className="brand" aria-label="Go to profile"><Avatar size={34} /><b>{NAME}</b></a>
        <span className="top-title">{title}</span>
        <button className="round" onClick={toggleTheme} aria-label="Toggle light and dark theme">
          {theme === "dark" ? <I.SunIcon size={19} /> : <I.MoonIcon size={19} />}
        </button>
        <a className="btn btn-accent" href={"mailto:" + EMAIL}>Hire me</a>
      </header>
      <nav className="dock" aria-label="Sections">
        {SECTIONS.map((s) => (
          <a key={s.id} href={"#" + s.id} aria-current={page === s.id ? "page" : undefined}>
            {page === s.id && <motion.i layoutId="dock-active" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <s.icon size={20} />
            <span>{s.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
