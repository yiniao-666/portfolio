import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import { useReveal } from '../components/useReveal'

export default function ProjectDetail() {
  const { slug } = useParams()
  const projectIndex = projects.findIndex((item) => item.slug === slug)
  const project = projects[projectIndex]
  useReveal()

  if (!project) {
    return (
      <main className="not-found">
        <span>404 / PROJECT NOT FOUND</span>
        <h1>THIS CASE<br />IS NOT IN THE INDEX.</h1>
        <Link to="/"><ArrowLeft size={18} /> RETURN HOME</Link>
      </main>
    )
  }

  const previous = projects[(projectIndex - 1 + projects.length) % projects.length]
  const next = projects[(projectIndex + 1) % projects.length]

  return (
    <main className="project-detail">
      <header className="detail-header container">
        <Link to="/" className="detail-header__back"><ArrowLeft size={18} /> ALL PROJECTS</Link>
        <div className="brand-mark brand-mark--small" aria-label="YI NIAO"><span>Y</span><i /><span>N</span><b /></div>
        <span>CASE STUDY / {project.year}</span>
      </header>

      <section className="detail-hero container">
        <div className="detail-hero__meta">
          <span>{project.number}</span>
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        <div className="detail-hero__cover">
          <img src={project.cover} alt={`${project.title} 项目主视觉`} />
        </div>
      </section>

      <section className="detail-overview container section">
        <div className="detail-overview__label" data-reveal>
          <span>01 — OVERVIEW</span>
          <span>PROJECT FOUNDATION</span>
        </div>
        <div className="detail-overview__intro" data-reveal>
          <h2>让视觉决策服务于<br />清晰的用户目标。</h2>
          <p>{project.description} 本案例页面保留了项目概述、职责、设计过程、核心界面和成果数据的完整结构，后续可直接替换成真实内容。</p>
        </div>
        <dl className="detail-overview__facts" data-reveal>
          <div><dt>ROLE</dt><dd>{project.role}</dd></div>
          <div><dt>DURATION</dt><dd>{project.duration}</dd></div>
          <div><dt>FIELDS</dt><dd>{project.tags.join(' / ')}</dd></div>
          <div><dt>RESULT</dt><dd>{project.result}</dd></div>
        </dl>
      </section>

      <section className="detail-process container section">
        <div className="detail-process__heading" data-reveal>
          <span>02 — PROCESS</span>
          <h2>FROM SIGNAL<br />TO SYSTEM</h2>
        </div>
        <div className="detail-process__steps">
          {[
            ['01', 'DISCOVER', '通过业务访谈、竞品观察和使用场景梳理，明确项目中最重要的问题与衡量标准。'],
            ['02', 'STRUCTURE', '建立信息架构与关键任务流，用低保真原型验证优先级和交互逻辑。'],
            ['03', 'EXPRESS', '把策略转译为视觉系统、组件与动效，让体验保持一致且具有识别度。'],
            ['04', 'REFINE', '结合反馈持续测试与收敛，并沉淀为便于团队协作的设计规范。'],
          ].map(([number, title, text]) => (
            <article data-reveal key={number}>
              <span>{number}</span><h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="detail-screens container section">
        <div className="detail-screens__heading" data-reveal>
          <span>03 — CORE VISUALS</span>
          <p>以下画面复用项目风格化占位素材；替换数据文件中的 cover 路径即可更新首页与详情页。</p>
        </div>
        <div className="detail-screens__grid">
          <img src={project.cover} alt={`${project.title} 核心界面 1`} data-reveal />
          <img src={project.cover} alt={`${project.title} 核心界面 2`} data-reveal />
        </div>
      </section>

      <section className="detail-result container section" data-reveal>
        <span>04 — OUTCOME</span>
        <p>{project.result}</p>
        <a href="mailto:hello@yiniao.design">DISCUSS A SIMILAR PROJECT <ArrowUpRight size={20} /></a>
      </section>

      <nav className="detail-nav container" aria-label="项目翻页">
        <Link to={`/projects/${previous.slug}`}>
          <span><ArrowLeft size={17} /> PREVIOUS</span>
          <strong>{previous.title}</strong>
        </Link>
        <Link to={`/projects/${next.slug}`}>
          <span>NEXT <ArrowRight size={17} /></span>
          <strong>{next.title}</strong>
        </Link>
      </nav>
    </main>
  )
}
