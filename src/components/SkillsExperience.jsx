import { useEffect, useRef, useState } from 'react'
import { skillGroups } from '../data/capabilities'
import { profile } from '../data/profile'
import SectionTitle from './SectionTitle'

function Counter({ value, suffix }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) {
        setDisplay(value)
      } else {
        const start = performance.now()
        const tick = (now) => {
          const progress = Math.min((now - start) / 1100, 1)
          setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
      observer.disconnect()
    }, { threshold: 0.5 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [value])

  return <span ref={ref}>{display}{suffix}</span>
}

export default function SkillsExperience() {
  return (
    <section className="skills section" id="about">
      <div className="container">
        <SectionTitle
          number="03"
          eyebrow="PRACTICE / PROCESS / TOOLS"
          title="SKILLS & TOOLKIT"
          note="不是熟练度百分比，而是持续投入并用于真实项目的工作能力。"
        />
        <div className="skills__list">
          {skillGroups.map((group, index) => (
            <article className="skill-row" data-reveal style={{ '--delay': `${index * 70}ms` }} key={group.number}>
              <span className="skill-row__number">{group.number}</span>
              <h3>{group.title}</h3>
              <div className="skill-row__items">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>

        <div className="impact">
          <div className="impact__label" data-reveal>
            <span>IMPACT & EXPERIENCE</span>
            <span>SELECTED NUMBERS</span>
          </div>
          <div className="impact__stats">
            {profile.stats.map((stat) => (
              <div className="impact__stat" data-reveal key={stat.label}>
                <Counter value={stat.value} suffix={stat.suffix} />
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
          <blockquote data-reveal>
            <span>“</span>
            设计不只是让界面看起来更好，而是让信息、行为与目标之间建立更清晰的关系。
          </blockquote>
        </div>
      </div>
    </section>
  )
}
