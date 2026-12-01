import { Container, Row, Col, Button } from "react-bootstrap";
import styles from "../GlassTechTemplate.module.css";

export default function ContactSection({ profile }) {
  return (
    <section id="glass-contact" className={`${styles.section} py-5`}>
      <Container>
        <span className={styles.sectionEyebrow}>05 / Contact</span>
        <h2 className={styles.sectionTitle}>Get in touch</h2>

        <Row className="justify-content-center">
          <Col lg={8}>
            <div className={`${styles.glass} ${styles.contactCard}`}>
              <h3 className={`${styles.heading} h2 mb-3`}>
                Let&apos;s work together
              </h3>
              <p className="mb-3">
                Have a project in mind or just want to say hi? My inbox is
                always open.
              </p>

              {profile.email && (
                <p className="mb-4">
                  <a
                    href={`mailto:${profile.email}`}
                    className={styles.contactEmail}
                  >
                    {profile.email}
                  </a>
                </p>
              )}

              <div className="d-flex flex-wrap justify-content-center gap-3">
                {profile.githubProfile && (
                  <Button
                    href={profile.githubProfile}
                    target="_blank"
                    rel="noreferrer"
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
                    variant="light"
                    className={styles.btnGhost}
                  >
                    LinkedIn
                  </Button>
                )}
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
