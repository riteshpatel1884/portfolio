import React, { useEffect } from "react";
import ProjectCard from "../parts/ProjectCard";
import { projects } from "../data";

export default function ProjectsPage({ target, ...actions }) {
  useEffect(() => { if (target) document.getElementById("project-" + target)?.scrollIntoView(); }, [target]);
  return projects.map((p) => <ProjectCard key={p.title} project={p} {...actions} />);
}
