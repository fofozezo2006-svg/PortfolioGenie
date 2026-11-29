import styles from "./WarmEditorialTemplate.module.css";

import NavbarComponent from "./components/NavbarComponent";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import EducationSection from "./components/EducationSection";
import ContactSection from "./components/ContactSection";
import FooterComponent from "./components/FooterComponent";

// Warm editorial template: same `portfolio` prop shape as the other templates
// (Portfolio schema fields + the `profile` object). View-only.
function WarmEditorialTemplate({ portfolio }) {
  const { description, profile, projects = [], education = [] } = portfolio;

  return (
    <div id="warm-top" className={styles.template}>
      <NavbarComponent logo={profile.name} />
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

export default WarmEditorialTemplate;