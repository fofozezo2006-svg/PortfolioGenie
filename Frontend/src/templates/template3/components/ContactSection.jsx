import { Container, Row, Col, Button } from "react-bootstrap";
import styles from "../WarmEditorialTemplate.module.css";

function ContactSection({ profile }) {
  return (
    <section id="warm-contact" className={styles.section}>
      <Container>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionNumber}>05</span>Contact
        </h2>

        <Row>
          <Col lg={8}>
            <p className={styles.contactText}>
              Have a project in mind or just want to say hi? My inbox is always
              open.
            </p>

            {profile.email && (
              <div>
                <a
                  href={`mailto:${profile.email}`}
                  className={`${styles.linkUnderline} ${styles.contactEmail}`}
                >
                  {profile.email}
                </a>
              </div>
            )}

            <div className="d-flex flex-wrap gap-3">
              {profile.githubProfile && (
                <Button
                  href={profile.githubProfile}
                  target="_blank"
                  rel="noreferrer"
                  variant="none"
                  className={styles.btnPrimary}
                >
                  GitHub
                </Button>
              )}
              {profile.linkedinProfile && (
                <Button
                  href={profile.linkedinProfile}
                  target="_blank"
                  rel="noreferrer"
                  variant="none"
                  className={styles.btnOutline}
                >
                  LinkedIn
                </Button>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default ContactSection;