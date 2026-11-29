import { Container, Row, Col, Image, Button } from "react-bootstrap";
import styles from "../WarmEditorialTemplate.module.css";

function HeroSection({ profile, description }) {
  return (
    <header className={styles.hero}>
      <Container>
        <Row className="align-items-center g-5">
          {/* Text column */}
          <Col lg={7} className="order-2 order-lg-1 text-center text-lg-start">
            <p className={`${styles.eyebrow} ${styles.fadeUp}`}>Hello, I’m</p>
            <h1 className={`${styles.heroName} ${styles.fadeUp} ${styles.delay1}`}>
              {profile.name}
            </h1>
            <h2 className={`${styles.heroRole} ${styles.fadeUp} ${styles.delay2}`}>
              {profile.jobTitle}
            </h2>
            <p
              className={`${styles.heroText} mx-auto mx-lg-0 ${styles.fadeUp} ${styles.delay3}`}
            >
              {description}
            </p>

            <div
              className={`d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start ${styles.fadeUp} ${styles.delay4}`}
            >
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

          {/* Avatar column */}
          <Col lg={5} className="order-1 order-lg-2 text-center">
            <Image
              src={profile.imageUrl}
              alt={profile.name}
              className={`${styles.avatar} ${styles.fadeUp} ${styles.delay2}`}
            />
          </Col>
        </Row>
      </Container>
    </header>
  );
}

export default HeroSection;