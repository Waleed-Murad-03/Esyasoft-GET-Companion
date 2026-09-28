import { SectionHeader } from '../components/ui/primitives'
import {
  CareerPaths, ImpactStrip, TechnologyLandscape, Verticals,
} from '../components/learn/LearnSections'
import LocationsMap from '../components/learn/LocationsMap'

export default function LearnWork() {
  return (
    <>
      <div className="container-page space-y-20 py-12">
        <section id="verticals" aria-labelledby="verticals-title">
          <SectionHeader title={<span id="verticals-title">Esyasoft 5 business verticals</span>} />
          <Verticals />
          <ImpactStrip />
        </section>

        <section id="global-presence" aria-labelledby="presence-title">
          <SectionHeader title={<span id="presence-title">Our global presence</span>} />
          <LocationsMap />
        </section>

        <section id="technology" aria-labelledby="tech-title">
          <SectionHeader
            eyebrow="02 · Understand the technology"
            title={<span id="tech-title">Technology landscape</span>}
            description="The platforms, languages and data technologies behind Esyasoft’s solutions — organised from the applications users see to the systems that keep them running."
          />
          <TechnologyLandscape />
        </section>

        <section id="journey-lead" aria-labelledby="lead-title">
          <SectionHeader title={<span id="lead-title">Where could your journey lead?</span>} />
          <CareerPaths />
        </section>
      </div>
    </>
  )
}
