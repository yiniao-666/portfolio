import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ project, variant = '' }) {
  return (
    <article className={`project-card ${variant}`} data-reveal>
      <Link to={`/projects/${project.slug}`} className="project-card__link" aria-label={`查看项目：${project.title}`}>
        <div className="project-card__visual">
          <img src={project.cover} alt={`${project.title} 项目视觉占位图`} />
          <span className="project-card__number">{project.number}</span>
        </div>
        <div className="project-card__meta">
          <div>
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
          <h3>{project.title}</h3>
          <div className="project-card__footer">
            <span className="project-card__rule" />
            <span>VIEW CASE</span>
            <ArrowRight size={20} strokeWidth={1.4} />
          </div>
        </div>
      </Link>
    </article>
  )
}
