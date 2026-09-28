import { SectionHeader } from '../components/ui/primitives'
import { TravelArrival, WelcomeKitAndLaptop, ZohoPlatform } from '../components/onboarding/OnboardingSections'
import { onboardingSteps } from '../data/onboardingData'

const sectionContent = {
  travel: <TravelArrival />,
  'welcome-kit': <WelcomeKitAndLaptop />,
  zoho: <ZohoPlatform />,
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