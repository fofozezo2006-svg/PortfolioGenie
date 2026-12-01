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
// with the other templates or the host app. Defined outside the component so
// the array keeps the same identity between renders (the navbar's scroll-spy
// effect depends on it).
const NAV_LINKS = [
  { id: "glass-home", label: "Home" },
  { id: "glass-about", label: "About" },
  { id: "glass-skills", label: "Skills" },
  { id: "glass-projects", label: "Projects" },
  { id: "glass-education", label: "Education" },
  { id: "glass-contact", label: "Contact" },
];

// Glass tech template: same `portfolio` prop shape as the other templates
// (Portfolio schema fields + the `profile` object). View-only.
function GlassTechTemplate({ portfolio }) {
  const { description, profile, projects = [], education = [] } = portfolio;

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
