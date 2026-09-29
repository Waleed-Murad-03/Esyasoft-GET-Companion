import { SectionHeader } from '../components/ui/primitives'
import { TravelArrival, WelcomeKitAndLaptop, ZohoPlatform } from '../components/onboarding/OnboardingSections'
import { onboardingSteps } from '../data/onboardingData'
import { useGuide } from '../context/guide'

const sectionContent = {
  travel: <TravelArrival />,
  'welcome-kit': <WelcomeKitAndLaptop />,
  zoho: <ZohoPlatform />,
}

export default function Onboarding() {
  const { hasSection } = useGuide()
  return (
    <div className="container-page space-y-20 py-12">
      {onboardingSteps.filter((s) => hasSection(s.id)).map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
          <SectionHeader title={<span id={`${s.id}-title`}>{s.label}</span>} />
          {sectionContent[s.id]}
        </section>
      ))}
    </div>
  )
}