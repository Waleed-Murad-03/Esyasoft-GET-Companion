import { ChevronRight } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/primitives'
import {
  CareerPaths, ImpactStrip, LearningJourney, TechnologyLandscape, Verticals,
} from '../components/learn/LearnSections'
import LocationsMap from '../components/learn/LocationsMap'

const steps = [
  { id: 'verticals', n: '01', label: 'Understand the business' },
  { id: 'global-presence', n: '', label: 'Global presence' },
  { id: 'technology', n: '02', label: 'Understand the technology' },
  { id: 'journey-lead', n: '03', label: 'See where your journey can lead' },
]

export default function LearnWork() {
  return (
    <>
      <PageHeader
        eyebrow="Learn & Work"
        title="What Esyasoft does — and what you’ll learn"
        description="Start with the business, understand the technology behind it, then see where your graduate journey can take you."
      >
        <nav aria-label="Page sections" className="mt-6 flex flex-wrap items-center gap-2">
          {steps.map((s, i) => (
            <span key={s.id} className="flex items-center gap-2">
              <a
                href={`#${s.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-esy-border bg-white px-3.5 py-2 text-sm font-medium text-esy-charcoal transition hover:border-esy-green/40 hover:text-esy-green-dark"
              >
                {s.n && <span className="text-xs font-bold text-esy-green tabular-nums">{s.n}</span>}
                {s.label}
              </a>
              {i < steps.length - 1 && <ChevronRight className="hidden size-4 text-esy-muted sm:block" aria-hidden="true" />}
            </span>
          ))}
        </nav>
      </PageHeader>

      <div className="container-page space-y-20 py-12">
        <section id="verticals" aria-labelledby="verticals-title">
          <SectionHeader
            eyebrow="01 · Understand the business"
            title={<span id="verticals-title">Five business verticals</span>}
            description="Esyasoft builds solutions across the energy and utility value chain. These are the areas you’ll hear about throughout your training."
          />
          <Verticals />
          <ImpactStrip />
        </section>

        <section id="global-presence" aria-labelledby="presence-title">
          <SectionHeader
            eyebrow="01 · Where Esyasoft operates"
            title={<span id="presence-title">Our global presence</span>}
            description="A diverse portfolio of product and solutions companies across the globe, focused on meeting the evolving demands of modern energy infrastructure. Select a region or a location to explore."
          />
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

        <section id="journey-lead" aria-labelledby="lead-title" className="space-y-12">
          <div>
            <SectionHeader
              eyebrow="03 · See where your journey can lead"
              title={<span id="lead-title">Graduate learning journey</span>}
              description="Everyone initially joins as a Graduate Engineer Trainee. Your learning builds step by step — from leadership and culture through to specialization and deployment."
            />
            <LearningJourney />
          </div>
          <div>
            <h3 className="mb-5 text-xl font-bold">Where could your journey lead?</h3>
            <CareerPaths />
          </div>
        </section>
      </div>
    </>
  )
}
