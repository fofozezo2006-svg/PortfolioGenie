import { Container, Row, Col, Button, Image } from "react-bootstrap";
import styles from "../GlassTechTemplate.module.css";

export default function HeroSection({ profile, description }) {
  const { name, jobTitle, imageUrl } = profile;

  const scrollTo = (event, id) => {
    event.preventDefault();
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="glass-home" className={`${styles.section} ${styles.hero}`}>
      <Container>
        <Row className="align-items-center gy-4">
          {/* Text column */}
          <Col lg={7} className="order-2 order-lg-1">
            {jobTitle && (
              <span className={`${styles.rolePill} ${styles.fadeIn}`}>
                {jobTitle}
              </span>
            )}

            <h1
              className={`${styles.heroName} ${styles.fadeIn} ${styles.delay1} mt-3 mb-3`}
            >
              Hi, I&apos;m <span>{name}</span>
            </h1>

            {description && (
              <p className={`${styles.lead} ${styles.fadeIn} ${styles.delay2}`}>
                {description}
              </p>
            )}

            <div
              className={`${styles.fadeIn} ${styles.delay3} d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start mt-4`}
            >
              <Button
                href="#glass-projects"
                className={styles.btnPrimary}
                onClick={(e) => scrollTo(e, "glass-projects")}
              >
                View My Work
              </Button>
              <Button
                href="#glass-contact"
                variant="light"
                className={styles.btnGhost}
                onClick={(e) => scrollTo(e, "glass-contact")}
              >
                Get in Touch
              </Button>
            </div>
          </Col>

          {/* Avatar column */}
          <Col lg={5} className="order-1 order-lg-2">
            <div className={`${styles.avatarWrap} ${styles.fadeIn}`}>
              <div className={styles.blob} aria-hidden="true" />
              <Image
                src={imageUrl}
                alt={name}
                roundedCircle
                className={styles.avatar}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
