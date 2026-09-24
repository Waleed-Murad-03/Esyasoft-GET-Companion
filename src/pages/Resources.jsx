import PageHeader from '../components/ui/PageHeader'
import { SectionHeader } from '../components/ui/primitives'
import HRAssistant from '../components/resources/HRAssistant'
import FAQ from '../components/resources/FAQ'
import { Benefits, CheckIns, SupportDirectory, ZohoSection } from '../components/resources/ResourceSections'

const sections = [
  { id: 'ask-hr', label: 'Ask HR' },
  { id: 'support', label: 'Support' },
  { id: 'zoho', label: 'Zoho & Onboarding' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'check-ins', label: 'Progress & Check-Ins' },
]

export default function Resources() {
  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Help, answers and essentials"
        description="Get quick answers, find the right team, complete your Zoho onboarding and understand your benefits."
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
        <section id="ask-hr" aria-labelledby="ask-title">
          <SectionHeader
            eyebrow="Ask HR"
            title={<span id="ask-title">Got a question?</span>}
            description="Ask in your own words or browse the FAQ. Answers come from the programme information in this companion."
          />
          <div className="grid gap-5 lg:grid-cols-2" id="faq">
            <HRAssistant />
            <FAQ />
          </div>
        </section>

        <section id="support" aria-labelledby="support-title">
          <SectionHeader
            eyebrow="Support directory"
            title={<span id="support-title">Who to contact</span>}
            description="The right team for every kind of question. Contact details will be added by the programme team."
          />
          <SupportDirectory />
        </section>

        <section id="zoho" aria-labelledby="zoho-title">
          <SectionHeader
            eyebrow="Zoho & onboarding"
            title={<span id="zoho-title">Your HR system</span>}
            description="Zoho is where your onboarding profile, attendance, leave and holidays live."
          />
          <ZohoSection />
        </section>

        <section id="benefits" aria-labelledby="benefits-title">
          <SectionHeader eyebrow="Benefits" title={<span id="benefits-title">What’s included</span>} />
          <Benefits />
        </section>

        <section id="check-ins" aria-labelledby="checkins-title">
          <SectionHeader
            eyebrow="Progress & check-ins"
            title={<span id="checkins-title">Track your first month</span>}
            description="Short, professional check-ins to pause, reflect and make sure you have what you need."
          />
          <CheckIns />
        </section>
      </div>
    </>
  )
}
