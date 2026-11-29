import { Container, Badge } from "react-bootstrap";
import styles from "../WarmEditorialTemplate.module.css";

function SkillsSection({ skills = [] }) {
  return (
    <section
      id="warm-skills"
      className={`${styles.section} ${styles.sectionAlt}`}
    >
      <Container>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionNumber}>02</span>Skills
        </h2>

        {skills.length === 0 && (
          <p className={styles.emptyText}>No skills added yet.</p>
        )}

        <div className="d-flex flex-wrap gap-3">
          {skills.map((skill) => (
            // bg="none" stops react-bootstrap from adding its default blue background
            <Badge key={skill} pill bg="none" className={styles.skillBadge}>
              {skill}
            </Badge>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default SkillsSection;