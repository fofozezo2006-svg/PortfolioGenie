import { Container, Badge } from "react-bootstrap";
import styles from "../GlassTechTemplate.module.css";

export default function SkillsSection({ skills = [] }) {
  return (
    <section id="glass-skills" className={`${styles.section} py-5`}>
      <Container>
        <span className={styles.sectionEyebrow}>02 / Skills</span>
        <h2 className={styles.sectionTitle}>Skills &amp; tools</h2>

        {skills.length === 0 && <p>No skills added yet.</p>}

        <div className="d-flex flex-wrap gap-3">
          {skills.map((skill) => (
            // bg="none" stops react-bootstrap from adding its default blue background
            <Badge key={skill} pill bg="none" className={styles.skillPill}>
              {skill}
            </Badge>
          ))}
        </div>
      </Container>
    </section>
  );
}
