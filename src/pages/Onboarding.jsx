import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { ProgressRing } from '../components/ui/primitives'
import { ChecklistGroup, TravelArrival, WelcomeKitAndLaptop, ZohoAside } from '../components/onboarding/OnboardingSections'
import { onboardingSteps, onboardingTaskGroups } from '../data/onboardingData'
import { useProgress } from '../context/progress'

const titles = {
  travel: ['Travel and arrival', 'Getting to the GCC is organised and supported — wherever you’re joining from.'],
  'welcome-kit': ['Welcome kit and laptop', 'What you receive on your first day.'],
  zoho: ['Zoho platform', 'Set up your profile, provide your documents and see how attendance, leave and holidays work. Tick items off as you go.'],
}
/** Tracks which section is in view for the stepper. */
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-100px 0px -55% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [ids])
  return active
}

const ids = onboardingSteps.map((s) => s.id)

export default function Onboarding() {
  const { tasksDone, tasksTotal } = useProgress()
  const active = useActiveSection(ids)
  const pct = Math.round((tasksDone / tasksTotal) * 100)
  const stepDone = (id) => id === 'zoho' && tasksDone === tasksTotal

  const sectionContent = {
    travel: <TravelArrival />,
    'welcome-kit': <WelcomeKitAndLaptop />,
    zoho: (
      <div className="space-y-5">
        <ChecklistGroup group={onboardingTaskGroups[1]} aside={<ZohoAside />} />
        <ChecklistGroup group={onboardingTaskGroups[0]} />
      </div>
    ),
  }
  return (
    <>
      <PageHeader
        eyebrow="Onboarding"
        title="Joining Esyasoft"
        description="Everything about joining as a Graduate Engineer Trainee — from travel and arrival to documents, Zoho and your first day."
        aside={
          <div className="flex items-center gap-4 rounded-2xl border border-esy-border bg-white p-4 pr-6 shadow-card">
            <ProgressRing value={pct} size={72} stroke={7}>
              <span className="text-base font-bold tabular-nums text-esy-dark">{pct}%</span>
            </ProgressRing>
            <div className="text-sm">
              <p className="font-semibold tabular-nums text-esy-dark">
                {tasksDone} of {tasksTotal} items
              </p>
              <p className="text-esy-muted">onboarding checklist</p>
            </div>
          </div>
        }
      />

      <div className="container-page grid gap-10 py-12 lg:grid-cols-[220px_1fr]">
        {/* Stepper */}
        <nav aria-label="Onboarding steps" className="hidden lg:block">
          <ol className="sticky top-24 space-y-1 border-l border-esy-border">
            {onboardingSteps.map((s, i) => {
              const isActive = active === s.id
              const done = stepDone(s.id)
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`-ml-px flex items-center gap-3 border-l-2 py-2 pl-4 text-sm transition ${
                      isActive ? 'border-esy-green font-semibold text-esy-dark' : 'border-transparent text-esy-muted hover:text-esy-charcoal'
                    }`}
                  >
                    <span
                      className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                        done ? 'bg-esy-green text-white' : isActive ? 'bg-esy-dark text-white' : 'bg-esy-background text-esy-muted ring-1 ring-esy-border'
                      }`}
                    >
                      {done ? <Check className="size-3.5" strokeWidth={3} /> : i + 1}
                    </span>
                    {s.label}
                  </a>
                </li>
              )
            })}
          </ol>
        </nav>

        <div className="min-w-0 space-y-16">
          {onboardingSteps.map((s, i) => {
            const [title, desc] = titles[s.id]
            return (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
                <div className="mb-6 flex items-start gap-4">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-esy-dark text-sm font-bold tabular-nums text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h2 id={`${s.id}-title`} className="text-2xl font-bold">
                      {title}
                    </h2>
                    {desc && <p className="mt-1 text-[15px] text-esy-text">{desc}</p>}
                  </div>
                </div>                {sectionContent[s.id]}
              </section>
            )
          })}
        </div>
      </div>
    </>
  )
}
