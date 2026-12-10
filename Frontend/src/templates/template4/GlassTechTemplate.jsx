import styles from "./GlassTechTemplate.module.css";

import NavbarComponent from "./components/NavbarComponent";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import EducationSection from "./components/EducationSection";
import ContactSection from "./components/ContactSection";
import FooterComponent from "./components/FooterComponent";

// Navbar links. Section ids are prefixed with "glass-" so they cannot collide
// with the other templates or the host app.
const NAV_LINKS = [
  { id: "glass-home", label: "Home" },
  { id: "glass-about", label: "About" },
  { id: "glass-skills", label: "Skills" },
  { id: "glass-projects", label: "Projects" },
  { id: "glass-education", label: "Education" },
  { id: "glass-contact", label: "Contact" },
];


function GlassTechTemplate({ portfolio }) {
  const { description, profile, projects = [], education = [] } = portfolio;       
  //this is a destructuring assignment that extracts the description, profile, projects, and education properties from the portfolio object. If projects or education are not provided, they default to empty arrays.

  return (
    <div className={styles.template}>
      <NavbarComponent name={profile.name} links={NAV_LINKS} />
      <HeroSection profile={profile} description={description} />
      <AboutSection profile={profile} />
      <SkillsSection skills={profile.skills} />
      <ProjectsSection projects={projects} />
      <EducationSection education={education} />
      <ContactSection profile={profile} />
      <FooterComponent name={profile.name} />
    </div>
  );
}

export default GlassTechTemplate;
