import PageHeader from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/primitives'
import AccommodationGallery from '../components/life/AccommodationGallery'
import {
  CityTransport, DailyLife, ExploreNearby, Guidelines,
} from '../components/life/LifeSections'

const sections = [
  { id: 'gcc', label: 'Life at the GCC' },
  { id: 'daily-life', label: 'Daily Life' },
  { id: 'guidelines', label: 'Rules of conduct' },
  { id: 'explore-nearby', label: 'Weekends & Nearby' },
]

export default function LifeCulture() {
  return (
    <>
      <PageHeader
        eyebrow="Life & Culture"
        title="Life at Esyasoft"
        description="Where you’ll live and learn, how a typical day runs, and how to make the most of your weekends."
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
          <SectionHeader title={<span id="gcc-title">Campus and accommodation</span>} />
          <AccommodationGallery />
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
          <SectionHeader title={<span id="guidelines-title">Rules of conduct</span>} />
          <Guidelines />
        </section>

        <section id="explore-nearby" aria-labelledby="nearby-title" className="space-y-8">
          <SectionHeader title={<span id="nearby-title">Explore nearby</span>} />
          <CityTransport />
          <ExploreNearby />
        </section>
      </div>
    </>
  )
}
