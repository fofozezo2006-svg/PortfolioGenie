import { Container, Row, Col } from "react-bootstrap";
import styles from "../WarmEditorialTemplate.module.css";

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
      id="warm-education"
      className={`${styles.section} ${styles.sectionAlt}`}
    >
      <Container>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionNumber}>04</span>Education
        </h2>

        {education.length === 0 && (
          <p className={styles.emptyText}>No education added yet.</p>
        )}

        {education.map((item, index) => (
          <div key={item._id ?? index} className={styles.eduItem}>
            <Row>
              {/* Dates on the left, details on the right */}
              <Col md={4} lg={3}>
                <p className={styles.date}>
                  {formatDate(item.startDate)} – {formatDate(item.endDate)}
                </p>
              </Col>
              <Col md={8} lg={9}>
                <h3 className={styles.eduDegree}>
                  {item.degree} in {item.field}
                </h3>
                <p className={styles.eduInstitution}>{item.institution}</p>
                {item.description && (
                  <p className={styles.eduText}>{item.description}</p>
                )}
              </Col>
            </Row>
          </div>
        ))}
      </Container>
    </section>
  );
}

export default EducationSection;