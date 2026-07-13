import { ArrowDown } from 'lucide-react'
import BrandHeader from './BrandHeader'
import ProfileInfo from './ProfileInfo'
import { profile } from '../data/profile'

export default function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <BrandHeader />
        <div className="hero__main">
          <div className="hero__copy">
            <div className="hero__eyebrow hero-enter hero-enter--2">
              <span className="green-rule" />
              <span>{profile.role}</span>
            </div>
            <h1 className="hero__name" aria-label={profile.name.join(' ')}>
              {profile.name.map((line, index) => (
                <span className={`hero__name-line hero-enter hero-enter--${index + 2}`} key={line}>
                  <i>{line}</i>
                </span>
              ))}
            </h1>
            <div className="hero__intro hero-enter hero-enter--4">
              <p>{profile.intro}</p>
              <a href="#work">VIEW SELECTED WORK <ArrowDown size={16} strokeWidth={1.5} /></a>
            </div>
          </div>

          <div className="hero-portrait hero-enter hero-enter--3" aria-label="设计师黑白人像占位图">
            <div className="hero-portrait__back" aria-hidden="true" />
            <img src="/assets/profile-female.png" alt="YI NIAO 女性设计师黑白半身形象" />
            <div className="hero-portrait__front" aria-hidden="true" />
            <span className="hero-portrait__caption">FEMALE PORTRAIT / EDITORIAL 2026</span>
          </div>
        </div>
        <ProfileInfo />
      </div>
    </section>
  )
}
