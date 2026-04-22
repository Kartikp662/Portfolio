import React from "react";

import globalStyles    from "./portfolioStyles";
import Navbar          from "./Navbar";
import HeroSection     from "./HeroSection";
import SkillsSection   from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import SoftSkills      from "./SoftSkills";
import Footer          from "./Footer";

export default function Portfolio() {
  return (
    <>
      {/* Inject global CSS once here */}
      <style>{globalStyles}</style>

      <Navbar />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <SoftSkills />
      <Footer />
    </>
  );
}