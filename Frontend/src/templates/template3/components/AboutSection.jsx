import { Container, Row, Col } from "react-bootstrap";
import styles from "../WarmEditorialTemplate.module.css";

function AboutSection({ profile }) {
  return (
    <section id="warm-about" className={styles.section}>
      <Container>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionNumber}>01</span>About
        </h2>

        <Row>
          <Col lg={9}>
            <p className={styles.bio}>{profile.bio}</p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default AboutSection;