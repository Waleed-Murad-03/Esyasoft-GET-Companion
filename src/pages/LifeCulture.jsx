import PageHeader from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/primitives'
import AccommodationGallery from '../components/life/AccommodationGallery'
import {
  DailyLife, GccHighlights, Guidelines, NetworkSection, ValuesSection, WelcomeKit,
} from '../components/life/LifeSections'

const sections = [
  { id: 'gcc', label: 'Life at the GCC' },
  { id: 'welcome-kit', label: 'Welcome Kit' },
  { id: 'daily-life', label: 'Daily Life' },
  { id: 'guidelines', label: 'Guidelines' },
  { id: 'culture', label: 'Culture' },
  { id: 'network', label: 'Network' },
]

export default function LifeCulture() {
  return (
    <>
      <PageHeader
        eyebrow="Life & Culture"
        title="Life at Esyasoft"
        description="Where you’ll live and learn, how a typical day runs, the guidelines to know, and the culture and people you’ll grow with."
      >
        <nav aria-label="Page sections" className="mt-6 flex flex-wrap gap-2">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-esy-border bg-white px-3.5 py-1.5 text-sm font-medium text-esy-charcoal transition hover:border-esy-green/40 hover:text-esy-green-dark"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="container-page space-y-20 py-12">
        <section id="gcc" aria-labelledby="gcc-title">
          <SectionHeader
            eyebrow="Life at the GCC"
            title={<span id="gcc-title">Your campus and accommodation</span>}
            description="Real photographs of the Global Capability Centre — the workspace, facilities and rooms that will be home during your programme."
          />
          <GccHighlights />
          <AccommodationGallery />
        </section>

        <section id="welcome-kit" aria-label="Welcome kit">
          <WelcomeKit />
        </section>

        <section id="daily-life" aria-labelledby="daily-title">
          <SectionHeader
            eyebrow="Daily life"
            title={<span id="daily-title">How your day runs</span>}
            description="Sessions run Monday to Friday. Here’s the shape of a typical day and what to wear."
          />
          <DailyLife />
        </section>

        <section id="guidelines" aria-labelledby="guidelines-title">
          <SectionHeader
            eyebrow="Campus & conduct"
            title={<span id="guidelines-title">Good to know</span>}
            description="A few simple guidelines that keep campus life safe and comfortable for everyone."
          />
          <Guidelines />
        </section>

        <section id="culture" aria-labelledby="culture-title">
          <SectionHeader
            align="center"
            eyebrow="Our culture"
            title={<span id="culture-title">Explore. Grow. Prosper.</span>}
            description="A people-first culture built on respect, collaboration and continuous learning."
          />
          <ValuesSection />
        </section>

        <section id="network" aria-labelledby="network-title">
          <SectionHeader
            eyebrow="People"
            title={<span id="network-title">Your network</span>}
            description="You won’t navigate the programme alone. These are the people and moments that will shape your journey."
          />
          <NetworkSection />
        </section>
      </div>
    </>
  )
}
