import { SectionHeader } from '../components/ui/primitives'
import { Benefits, WhoToContact } from '../components/resources/ResourceSections'

export default function Resources() {
  return (
    <>
      <div className="container-page space-y-20 py-12">
        <section id="benefits" aria-labelledby="benefits-title">
          <SectionHeader title={<span id="benefits-title">Benefits</span>} />
          <Benefits />
        </section>

        <section id="contacts" aria-labelledby="contacts-title">
          <SectionHeader title={<span id="contacts-title">Who to contact</span>} />
          <WhoToContact />
        </section>
      </div>
    </>
  )
}