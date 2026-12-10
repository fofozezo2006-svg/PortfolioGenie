import { Container, Row, Col } from "react-bootstrap";
import styles from "../CreativeTemplate.module.css";

// Dates arrive as ISO strings (or Date objects) from the backend
const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })
    : "Present";

function EducationSection({ education = [] }) {
  return (
    <section
      id="creative-education"
      className={`${styles.section} ${styles.sectionAlt}`}
    >
      <Container>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionNumber}>04.</span>Education
        </h2>

        {education.length === 0 && (
          <p className={styles.emptyText}>No education added yet.</p>
        )}

        <Row>
          <Col lg={8}>
            {education.map((item, index) => (
              <div key={item._id ?? index} className={styles.timelineItem}>
                <small className={styles.date}>
                  {formatDate(item.startDate)} – {formatDate(item.endDate)}
                </small>
                <h3 className={styles.eduDegree}>
                  {item.degree} in {item.field}
                </h3>
                <div className={styles.eduInstitution}>{item.institution}</div>
                {item.description && (
                  <p className={styles.eduText}>{item.description}</p>
                )}
              </div>
            ))}
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default EducationSection;