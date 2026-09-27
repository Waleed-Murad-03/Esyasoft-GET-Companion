import PageHeader from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/primitives'
import AccommodationGallery from '../components/life/AccommodationGallery'
import {
  DailyLife, DayOneEssentials, ExploreNearby, GccHighlights, Guidelines, WeekendTransport,
} from '../components/life/LifeSections'
import { placesIntro } from '../data/placesData'

const sections = [
  { id: 'gcc', label: 'Life at the GCC' },
  { id: 'essentials', label: 'Day-One Essentials' },
  { id: 'daily-life', label: 'Daily Life' },
  { id: 'guidelines', label: 'Guidelines' },
  { id: 'explore-nearby', label: 'Weekends & Nearby' },
]

export default function LifeCulture() {
  return (
    <>
      <PageHeader
        eyebrow="Life & Culture"
        title="Life at Esyasoft"
        description="Where you’ll live and learn, what you receive on day one, how a typical day runs, and how to make the most of your weekends."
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

        <section id="essentials" aria-labelledby="essentials-title">
          <SectionHeader
            eyebrow="Day-one essentials"
            title={<span id="essentials-title">What you receive</span>}
            description="Your welcome kit — including the official T-shirt for Days 1–2 — and the company laptop you’ll use for training and work."
          />
          <DayOneEssentials />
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

        <section id="explore-nearby" aria-labelledby="nearby-title" className="space-y-8">
          <SectionHeader
            eyebrow={placesIntro.title}
            title={<span id="nearby-title">Make the most of your weekends.</span>}
            description={`${placesIntro.subtitle}.`}
          />
          <WeekendTransport />
          <ExploreNearby />
        </section>
      </div>
    </>
  )
}
