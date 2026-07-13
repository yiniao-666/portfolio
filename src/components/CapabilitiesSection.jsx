import CapabilityCard from './CapabilityCard'
import { capabilities } from '../data/capabilities'

export default function CapabilitiesSection() {
  return (
    <section className="capabilities">
      <div className="container">
        <div className="capabilities__heading" data-reveal>
          <span>04 — CORE CAPABILITIES</span>
          <h2>WHAT I BRING<br />TO THE WORK</h2>
        </div>
        <div className="capabilities__grid">
          {capabilities.map((capability, index) => (
            <CapabilityCard capability={capability} index={index} key={capability.number} />
          ))}
        </div>
      </div>
    </section>
  )
}
