import { ArrowUpRight } from 'lucide-react'

export default function CapabilityCard({ capability, index }) {
  const Icon = capability.icon
  return (
    <article className="capability-card" data-reveal style={{ '--delay': `${index * 90}ms` }}>
      <div className="capability-card__top">
        <span>{capability.number}</span>
        <Icon size={30} strokeWidth={1.25} aria-hidden="true" />
      </div>
      <div className="capability-card__body">
        <h3>{capability.title}</h3>
        <p>{capability.description}</p>
      </div>
      <ArrowUpRight className="capability-card__arrow" size={23} strokeWidth={1.25} aria-hidden="true" />
    </article>
  )
}
