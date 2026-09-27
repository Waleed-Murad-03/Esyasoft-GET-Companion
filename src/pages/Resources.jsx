import PageHeader from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/primitives'
import { Benefits, Tools, WhoToContact } from '../components/resources/ResourceSections'

export default function Resources() {
  return (
    <>
      <PageHeader eyebrow="Resources" title="Services, benefits and people" />

      <div className="container-page space-y-20 py-12">
        <section id="benefits" aria-labelledby="benefits-title">
          <SectionHeader title={<span id="benefits-title">Benefits</span>} />
          <Benefits />
        </section>

        <section id="contacts" aria-labelledby="contacts-title">
          <SectionHeader title={<span id="contacts-title">Who to contact</span>} />
          <WhoToContact />
        </section>

        <section id="tools" aria-labelledby="tools-title">
          <SectionHeader
            eyebrow="Tools"
            title={<span id="tools-title">Systems you’ll use</span>}
            description="Links will be activated once the programme team shares them."
          />
          <Tools />
        </section>
      </div>
    </>
  )
}