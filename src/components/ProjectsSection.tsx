import type { ProjectItem } from '../content/portfolio'

interface ProjectsSectionProps {
  id: string
  projects: ProjectItem[]
}

export function ProjectsSection({ id, projects }: ProjectsSectionProps) {
  return (
    <section id={id} className="section-block">
      <div className="section-header" data-reveal>
        <p className="eyebrow">Builds</p>
        <h2>Projects</h2>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <article
            key={project.title}
            className="surface-card project-card"
            data-reveal
            style={{ ['--reveal-index' as string]: index }}
          >
            <h3>{project.title}</h3>
            <p className="project-summary">{project.summary}</p>
            {project.link ? (
              <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                View Repository
              </a>
            ) : null}
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <div className="chip-list">
              {project.tech.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
