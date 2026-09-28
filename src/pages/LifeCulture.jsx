import { SectionHeader } from '../components/ui/primitives'
import AccommodationGallery from '../components/life/AccommodationGallery'
import {
  CityTransport, DailyLife, ExploreNearby, Guidelines,
} from '../components/life/LifeSections'

export default function LifeCulture() {
  return (
    <div className="container-page space-y-20 py-12">
      <section id="gcc" aria-labelledby="gcc-title">
        <SectionHeader title={<span id="gcc-title">Campus and accommodation</span>} />
        <AccommodationGallery />
      </section>

      <section id="daily-life" aria-labelledby="daily-title">
        <SectionHeader title={<span id="daily-title">A typical weekday</span>} />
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
  )
}