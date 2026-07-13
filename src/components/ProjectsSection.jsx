import SectionTitle from './SectionTitle'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

const variants = ['project-card--featured', 'project-card--tall', '', '', 'project-card--wide', '']

export default function ProjectsSection() {
  return (
    <section className="projects section" id="work">
      <div className="container">
        <SectionTitle
          number="02"
          eyebrow="CURATED INDEX / 2024—2026"
          title="SELECTED PROJECTS"
          note="产品体验、品牌视觉、AI 创意与动效设计的六个代表项目。"
        />
        <div className="projects__directory" aria-label="项目编号目录" data-reveal>
          {projects.map((project) => (
            <a href={`#project-${project.number}`} key={project.id}>
              <b>{project.number}</b><span>{project.title}</span>
            </a>
          ))}
        </div>
        <div className="projects__grid">
          {projects.map((project, index) => (
            <div id={`project-${project.number}`} className="project-card-wrap" key={project.id}>
              <ProjectCard project={project} variant={variants[index]} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
