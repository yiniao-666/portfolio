import HeroSection from '../components/HeroSection'
import ProjectsSection from '../components/ProjectsSection'
import SkillsExperience from '../components/SkillsExperience'
import CapabilitiesSection from '../components/CapabilitiesSection'
import ContactFooter from '../components/ContactFooter'
import { useReveal } from '../components/useReveal'

export default function Home() {
  useReveal()

  return (
    <main>
      <HeroSection />
      <ProjectsSection />
      <SkillsExperience />
      <CapabilitiesSection />
      <ContactFooter />
    </main>
  )
}
