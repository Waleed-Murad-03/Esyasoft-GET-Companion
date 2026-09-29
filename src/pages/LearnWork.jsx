import { SectionHeader } from '../components/ui/primitives'
import {
  CareerPaths, TechnologyLandscape, Verticals,
} from '../components/learn/LearnSections'
import LocationsMap from '../components/learn/LocationsMap'
import { useGuide } from '../context/guide'

export default function LearnWork() {
  const { hasSection } = useGuide()
  return (
    <>
      <div className="container-page space-y-20 py-12">
        <section id="verticals" aria-labelledby="verticals-title">
          <SectionHeader
            title={<span id="verticals-title">Esyasoft 5 business verticals</span>}
            description={'The areas you’ll learn about and work on'}
          />
          <Verticals />
        </section>

        <section id="global-presence" aria-labelledby="presence-title">
          <SectionHeader title={<span id="presence-title">Our global presence</span>} />
          <LocationsMap />
        </section>

        <section id="technology" aria-labelledby="tech-title">
          <SectionHeader title={<span id="tech-title">Technology stack</span>} />
          <TechnologyLandscape />
        </section>

        {hasSection('journey-lead') && (
          <section id="journey-lead" aria-labelledby="lead-title">
            <SectionHeader title={<span id="lead-title">Where could your journey lead?</span>} />
            <CareerPaths />
          </section>
        )}
      </div>
    </>
  )
}
