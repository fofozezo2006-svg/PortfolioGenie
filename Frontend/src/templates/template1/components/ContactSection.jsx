import { Container, Row, Col, Button } from "react-bootstrap";
import styles from "../CreativeTemplate.module.css";

function ContactSection({ profile }) {
  return (
    <section id="creative-contact" className={styles.section}>
      <Container>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionNumber}>05.</span>Contact
        </h2>

        <Row>
          <Col lg={8}>
            <p className={styles.contactText}>
              Have a project in mind or just want to say hi? My inbox is always
              open.
            </p>

            {profile.email && (
              <a href={`mailto:${profile.email}`} className={styles.contactEmail}>
                {profile.email}
              </a>
            )}

            <div className="d-flex flex-wrap gap-3">
              {profile.githubProfile && (
                <Button
                  href={profile.githubProfile}
                  target="_blank"
                  rel="noreferrer"
                  variant="info"
                  className={`${styles.lift} rounded-pill px-4`}
                >
                  GitHub
                </Button>
              )}
              {profile.linkedinProfile && (
                <Button
                  href={profile.linkedinProfile}
                  target="_blank"
                  rel="noreferrer"
                  variant="outline-light"
                  className={`${styles.lift} rounded-pill px-4`}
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