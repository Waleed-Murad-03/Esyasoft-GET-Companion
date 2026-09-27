import { Sparkles } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/primitives'
import { Benefits, Tools, WhoToContact } from '../components/resources/ResourceSections'
import { openAssistant } from '../lib/assistantEvents'

const sections = [
  { id: 'benefits', label: 'Benefits' },
  { id: 'contacts', label: 'Who to Contact' },
  { id: 'tools', label: 'Tools' },
]

export default function Resources() {
  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Services, benefits and people"
        description="The important services, benefits and people you may need during the programme."
        aside={
          <button
            type="button"
            onClick={() => openAssistant()}
            className="group flex items-center gap-3 rounded-2xl border border-esy-border bg-white p-4 pr-5 text-left shadow-card transition hover:border-esy-green/40"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-esy-green text-white">
              <Sparkles className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-esy-dark">Have a question?</span>
              <span className="block text-xs text-esy-muted">Ask the GET Companion assistant</span>
            </span>
          </button>
        }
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
        <section id="benefits" aria-labelledby="benefits-title">
          <SectionHeader eyebrow="Benefits" title={<span id="benefits-title">What’s included</span>} />
          <Benefits />
        </section>

        <section id="contacts" aria-labelledby="contacts-title">
          <SectionHeader
            eyebrow="Who to contact"
            title={<span id="contacts-title">Not sure who to ask? Start here.</span>}
            description="The people who support Graduate Engineer Trainees with travel, logistics and HR."
          />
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
