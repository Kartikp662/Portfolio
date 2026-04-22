import React from "react";

const projects = [
  {
    title: "PG Finder",
    desc:  "Full-stack web app for finding paying guest accommodations. Built with React frontend and Node.js + Express + MongoDB + JWT backend.",
    badge: "in progress",
    link:  "#",
  },
  {
    title: "Personal Portfolio",
    desc:  "Responsive portfolio website showcasing projects and skills built with React.",
    badge: "web",
    link:  "#",
  },
];

export default function ProjectsSection() {
  return (
    <div className="pf-section" id="projects">
      <div className="pf-section-label">// projects</div>
      <div className="pf-projects">
        {projects.map((p) => (
          <a
            className="pf-project-card"
            key={p.title}
            href={p.link}
            style={{ textDecoration: "none" }}
          >
            <div>
              <div className="pf-proj-title">{p.title}</div>
              <div className="pf-proj-desc">{p.desc}</div>
            </div>
            <span className="pf-proj-badge">{p.badge}</span>
          </a>
        ))}
      </div>
    </div>
  );
}