import { Container, Row, Col } from "react-bootstrap";
import styles from "../GlassTechTemplate.module.css";

export default function AboutSection({ profile }) {
  return (
    <section id="glass-about" className={`${styles.section} py-5`}>
      <Container>
        <span className={styles.sectionEyebrow}>01 / About</span>
        <h2 className={styles.sectionTitle}>About me</h2>

        <Row className="g-4">
          {/* Bio card */}
          <Col lg={7}>
            <div className={`${styles.glass} p-4 p-md-5 h-100`}>
              <p className={styles.aboutText}>{profile.bio}</p>
            </div>
          </Col>

          {/* Quick facts card */}
          <Col lg={5}>
            <div className={`${styles.glass} p-4 h-100`}>
              <ul className={styles.factList}>
                {profile.jobTitle && (
                  <li className={styles.factItem}>
                    <span className={styles.factLabel}>Role</span>
                    <span className={styles.factValue}>{profile.jobTitle}</span>
                  </li>
                )}
                {profile.email && (
                  <li className={styles.factItem}>
                    <span className={styles.factLabel}>Email</span>
                    <a
                      href={`mailto:${profile.email}`}
                      className={`${styles.factValue} text-decoration-none`}
                    >
                      {profile.email}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
