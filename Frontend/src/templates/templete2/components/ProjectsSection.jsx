import { Container, Row, Col, Card, Button } from "react-bootstrap";
import styles from "../CreativeTemplate.module.css";

function ProjectsSection({ projects = [] }) {
  return (
    <section id="creative-projects" className={styles.section}>
      <Container>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionNumber}>03.</span>Projects
        </h2>

        {projects.length === 0 && (
          <p className={styles.emptyText}>No projects yet.</p>
        )}

        <Row className="g-4">
          {projects.map((project, index) => (
            <Col key={project._id ?? index} xs={12} md={6} lg={4}>
              <Card className={`${styles.projectCard} h-100`}>
                {project.image && (
                  <Card.Img
                    variant="top"
                    src={project.image}
                    alt={project.title}
                    className={styles.projectImg}
                  />
                )}

                <Card.Body className="d-flex flex-column">
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text className={styles.projectText}>
                    {project.description}
                  </Card.Text>

                  <div className="mt-auto d-flex flex-wrap gap-2">
                    {project.githubUrl && (
                      <Button
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        variant="outline-light"
                        size="sm"
                        className={`${styles.lift} rounded-pill px-3`}
                      >
                        GitHub
                      </Button>
                    )}
                    {project.liveUrl && (
                      <Button
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        variant="info"
                        size="sm"
                        className={`${styles.lift} rounded-pill px-3`}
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

export default ProjectsSection;