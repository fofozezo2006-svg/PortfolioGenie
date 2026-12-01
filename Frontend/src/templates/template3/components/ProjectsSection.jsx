import { Container, Row, Col, Card } from "react-bootstrap";
import styles from "../WarmEditorialTemplate.module.css";

function ProjectsSection({ projects = [] }) {
  return (
    <section id="warm-projects" className={styles.section}>
      <Container>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionNumber}>03</span>Projects
        </h2>

        {projects.length === 0 && (
          <p className={styles.emptyText}>No projects yet.</p>
        )}

        <Row className="g-4">
          {projects.map((project, index) => (
            <Col key={project._id ?? index} xs={12} md={6} lg={4}>
              <Card className={`${styles.projectCard} h-100`}>
                {project.image && (
                  <div className={styles.projectImgWrap}>
                    <Card.Img
                      variant="top"
                      src={project.image}
                      alt={project.title}
                      className={styles.projectImg}
                    />
                  </div>
                )}

                <Card.Body className="d-flex flex-column">
                  <Card.Title className={styles.projectTitle}>
                    {project.title}
                  </Card.Title>
                  <Card.Text>{project.description}</Card.Text>

                  <div className="mt-auto d-flex flex-wrap gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.linkUnderline}
                      >
                        GitHub ↗
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={styles.linkUnderline}
                      >
                        Live Demo ↗
                      </a>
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
