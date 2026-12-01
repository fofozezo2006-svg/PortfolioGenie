import { Container, Row, Col } from "react-bootstrap";
import styles from "../GlassTechTemplate.module.css";

// Dates arrive as ISO strings (or Date objects) from the backend
const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })
    : "Present";

export default function EducationSection({ education = [] }) {
  return (
    <section id="glass-education" className={`${styles.section} py-5`}>
      <Container>
        <span className={styles.sectionEyebrow}>04 / Education</span>
        <h2 className={styles.sectionTitle}>Education</h2>

        {education.length === 0 && <p>No education added yet.</p>}

        <Row>
          <Col lg={9}>
            <div className="d-flex flex-column gap-4">
              {education.map((item, index) => (
                <div
                  key={item._id ?? index}
                  className={`${styles.glass} ${styles.eduCard}`}
                >
                  <span className={styles.eduYears}>
                    {formatDate(item.startDate)} – {formatDate(item.endDate)}
                  </span>
                  <h3 className={`${styles.heading} h5 mt-3 mb-1`}>
                    {item.degree} in {item.field}
                  </h3>
                  <div className={styles.eduInstitution}>{item.institution}</div>
                  {item.description && (
                    <p className="mt-2 mb-0">{item.description}</p>
                  )}
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
