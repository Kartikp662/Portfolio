import React from "react";

const skills = [
  { cat: "Languages", pills: ["JavaScript", "Python", "Java"],  green: false },
  { cat: "Frontend",  pills: ["HTML", "CSS", "React"],           green: true  },
  { cat: "Backend",   pills: ["Node.js", "Express"],             green: false },
  { cat: "Database",  pills: ["MongoDB", "MySQL"],               green: true  },
  { cat: "Tools",     pills: ["Git", "GitHub", "JWT"],           green: false },
];

export default function SkillsSection() {
  return (
    <div className="pf-section" id="skills">
      <div className="pf-section-label">// tech stack</div>
      <div className="pf-skills-grid">
        {skills.map((s) => (
          <div className="pf-skill-card" key={s.cat}>
            <div className="pf-skill-cat">{s.cat}</div>
            <div className="pf-skill-items">
              {s.pills.map((p) => (
                <span key={p} className={s.green ? "pf-pill-green" : "pf-pill"}>
                  {p}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}