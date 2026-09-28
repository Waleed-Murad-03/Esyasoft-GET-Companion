import { SectionHeader } from '../components/ui/primitives'
import { ChecklistGroup, TravelArrival, WelcomeKitAndLaptop, ZohoAside } from '../components/onboarding/OnboardingSections'
import { onboardingSteps, onboardingTaskGroups } from '../data/onboardingData'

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

export default function Onboarding() {
  return (
    <div className="container-page space-y-20 py-12">
      {onboardingSteps.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
          <SectionHeader title={<span id={`${s.id}-title`}>{s.label}</span>} />
          {sectionContent[s.id]}
        </section>
      ))}
    </div>
  )
}