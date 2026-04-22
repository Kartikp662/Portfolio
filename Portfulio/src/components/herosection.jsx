import React from "react";

export default function HeroSection() {
  return (
    <div className="pf-hero" id="contact">
      <div className="pf-tag">
        <span className="pf-dot" />
        open to opportunities
      </div>

      <h1 className="pf-name">
        Kartik <span className="pf-name-accent">Pawar</span>
      </h1>

      <p className="pf-bio">
        Aspiring Software Engineer pursuing a Diploma in Computer Science.
        Building full-stack applications with JavaScript, Node.js, and MongoDB.
        Passionate about impactful tech and continuous learning.
      </p>

      <div className="pf-contacts">
        <a className="pf-chip" href="mailto:pawarkartik662@gmail.com">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m2 7 10 7 10-7" />
          </svg>
          pawarkartik662@gmail.com
        </a>
        <a
           className="pf-chip"
          href="https://www.linkedin.com/in/kartik-pawar-822250273/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="2" width="20" height="20" rx="3" />
            <path d="M8 11v5M8 8v.01M12 16v-5m4 5v-3a2 2 0 0 0-4 0" />
          </svg>
          kartik-pawar
        </a> 
      </div>
    </div>
  );
}