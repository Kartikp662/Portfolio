import React from "react";

export default function Navbar() {
  return (
    <nav className="pf-navbar">
      <a className="pf-navbar-logo" href="#">kp.dev</a>
      <div className="pf-navbar-links">
        <a className="pf-navbar-link" href="#skills">Skills</a>
        <a className="pf-navbar-link" href="#projects">Projects</a>
        <a className="pf-navbar-link" href="#contact">Contact</a>
      </div>
    </nav>
  );
}