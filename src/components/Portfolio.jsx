import React, { useEffect, useState } from "react";
import Header from "./parts/Header";
import IdentityCard from "./parts/IdentityCard";
import ProfilePage from "./pages/ProfilePage";
import ProjectsPage from "./pages/ProjectsPage";
import ExperiencePage from "./pages/ExperiencePage";
import SkillsPage from "./pages/SkillsPage";
import EducationPage from "./pages/EducationPage";
import ContactPage from "./pages/ContactPage";
import { SECTIONS } from "./sections";
import "./portfolio.css";

const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ } };

const readRoute = () => {
  const [page, arg = ""] = window.location.hash.replace("#", "").split("/");
  return { page: SECTIONS.some((s) => s.id === page) ? page : "profile", arg };
};

export default function Portfolio() {
  const [route, setRoute] = useState(readRoute);
  const [theme, setTheme] = useState(() => read("portfolio-theme", "dark"));
  const [likes, setLikes] = useState(() => read("portfolio-likes", {}));
  const [chat, setChat] = useState([]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [route.page]);
  useEffect(() => { write("portfolio-theme", theme); }, [theme]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 2000); return () => clearTimeout(t); }, [toast]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const toggleLike = (id) => setLikes((l) => { const n = { ...l, [id]: !l[id] }; write("portfolio-likes", n); return n; });
  const share = async (url) => {
    try {
      if (navigator.share) await navigator.share({ title: "Ritesh Patel", url });
      else { await navigator.clipboard.writeText(url); setToast("Link copied"); }
    } catch { /* share cancelled */ }
  };
  const actions = { likes, toggleLike, share };

  return (
    <div className="app" data-theme={theme} data-page={route.page}>
      <Header page={route.page} theme={theme} toggleTheme={toggleTheme} />
      <div className="layout">
        <aside><IdentityCard share={share} /></aside>
        <main key={route.page}>
          {route.page === "profile" && <ProfilePage theme={theme} {...actions} />}
          {route.page === "projects" && <ProjectsPage target={route.arg} {...actions} />}
          {route.page === "experience" && <ExperiencePage />}
          {route.page === "skills" && <SkillsPage />}
          {route.page === "education" && <EducationPage />}
          {route.page === "contact" && <ContactPage about={route.arg} chat={chat} setChat={setChat} />}
        </main>
      </div>
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
