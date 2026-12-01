import { Container, Row, Col, Card, Button } from "react-bootstrap";
import styles from "../GlassTechTemplate.module.css";

export default function ProjectsSection({ projects = [] }) {
  return (
    <section id="glass-projects" className={`${styles.section} py-5`}>
      <Container>
        <span className={styles.sectionEyebrow}>03 / Projects</span>
        <h2 className={styles.sectionTitle}>Selected work</h2>

        {projects.length === 0 && <p>No projects yet.</p>}

        <Row className="g-4">
          {projects.map((project, index) => (
            <Col key={project._id ?? index} xs={12} md={6} lg={4}>
              <Card className={`${styles.glass} ${styles.projectCard}`}>
                {project.image && (
                  <Card.Img
                    variant="top"
                    src={project.image}
                    alt={project.title}
                    className={styles.projectImg}
                  />
                )}

                <Card.Body className="d-flex flex-column p-4">
                  <Card.Title className={styles.projectTitle}>
                    {project.title}
                  </Card.Title>
                  <Card.Text className={styles.projectText}>
                    {project.description}
                  </Card.Text>

                  <div className="mt-auto d-flex flex-wrap gap-2">
                    {project.githubUrl && (
                      <Button
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        variant="light"
                        className={`${styles.btnGhost} ${styles.btnSm}`}
                      >
                        GitHub
                      </Button>
                    )}
                    {project.liveUrl && (
                      <Button
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={`${styles.btnPrimary} ${styles.btnSm}`}
                      >
                        Live Demo
                      </Button>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
