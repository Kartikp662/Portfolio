import React from "react";

const softSkills = [
  "Effective Communication",
  "Team Collaboration",
  "Quick Learning",
  "Time Management",
  "Problem-Solving Mindset",
];

export default function SoftSkills() {
  return (
    <div className="pf-section">
      <div className="pf-section-label">// soft skills</div>
      <div className="pf-softskills">
        {softSkills.map((s) => (
          <div className="pf-ss-item" key={s}>
            <span className="pf-ss-icon" />
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}