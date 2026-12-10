import type { Project } from "../types/portfolio";

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  const { title, description, technologies = [], githubUrl, liveUrl, image } = project;

  return (
    <article className="project-card">
      {image && (
        <div className="image-container">
          <img src={image} alt={`${title} project thumbnail`} />
        </div>
      )}
      <div className="project-content">
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>

        {technologies.length > 0 && (
          <ul className="project-tech">
            {technologies.map((tech) => (
              <li key={tech} className="tech-tag">
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="project-links">
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer">
              Visit Project <i className="fas fa-external-link-alt"></i>
            </a>
          )}
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
              Source Code <i className="fa-brands fa-github"></i>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

interface ProjectsProps {
  projects?: Project[];
}

export default function Projects({ projects = [] }: ProjectsProps) {
  if (!projects.length) return null;

  return (
    <section className="projects section" id="projects">
      <div className="container projects-container">
        <h2 className="section-title">Projects</h2>
        <div className="project-list">
          {projects.map((project, i) => (
            <ProjectCard key={project._id ?? `${project.title}-${i}`} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
