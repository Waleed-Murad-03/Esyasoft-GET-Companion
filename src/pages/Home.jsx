import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Coffee, Shirt, UtensilsCrossed } from 'lucide-react'
import HeroDashboard from '../components/home/HeroDashboard'
import { OnboardingChecklist, ProgressOverview, QuickActions, UpcomingCard } from '../components/home/DashboardWidgets'
import { useProgress } from '../context/progress'
import { dailySchedule, dressCode } from '../data/guidelinesData'
import { gallery, welcomeKitImage } from '../data/accommodationData'
import workspace from '../assets/images/workspace.jpeg'

function DayAtAGlance() {
  const { journey } = useProgress()
  const earlyDays = journey.phase !== 'after' && journey.currentDay <= 2
  const dress = earlyDays ? dressCode[0] : dressCode[1]
  const rows = [
    { icon: Clock, label: 'Sessions start', value: dailySchedule.start },
    { icon: Coffee, label: 'Tea breaks', value: '2 × ~20 min' },
    { icon: UtensilsCrossed, label: 'Lunch', value: '~1 hour' },
    { icon: Shirt, label: 'Dress code', value: dress.what },
  ]
  return (
    <article className="card flex flex-col p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-bold">Your day at a glance</h2>
      </div>
      <ul className="flex-1 divide-y divide-esy-border">
        {rows.map((r) => (
          <li key={r.label} className="flex items-center justify-between gap-3 py-3 first:pt-0">
            <span className="flex items-center gap-2.5 text-sm text-esy-text">
              <r.icon className="size-4 text-esy-green" aria-hidden="true" />
              {r.label}
            </span>
            <span className="text-right text-sm font-semibold text-esy-dark">{r.value}</span>
          </li>
        ))}
      </ul>
      <Link
        to="/life#daily-life"
        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-esy-green-dark hover:text-esy-green"
      >
        Daily life & guidelines <ArrowRight className="size-4" />
      </Link>
    </article>
  )
}

function ExploreCard({ to, image, eyebrow, title, text }) {
  return (
    <Link to={to} className="group card card-hover overflow-hidden">
      <div className="aspect-[16/9] overflow-hidden bg-esy-background">
        <img
          src={image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="p-5">
        <p className="eyebrow">{eyebrow}</p>
        <p className="mt-1.5 flex items-center justify-between gap-2 text-base font-semibold text-esy-dark">
          {title}
          <ArrowRight className="size-4 text-esy-muted transition group-hover:translate-x-0.5 group-hover:text-esy-green" />
        </p>
        <p className="mt-1 text-sm text-esy-text">{text}</p>
      </div>
    </Link>
  )
}

export default function Home() {
  const recreation = gallery.find((g) => g.id === 'recreation').src
  const bedroom = gallery.find((g) => g.id === 'bedroom').src
  return (
    <div className="animate-fade-up">
      <HeroDashboard />

      <div className="container-page mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <UpcomingCard />
        <DayAtAGlance />
        <div className="md:col-span-2 lg:col-span-1">
          <ProgressOverview />
        </div>
      </div>

      <div className="container-page mt-12">
        <QuickActions />
      </div>

      <div className="container-page mt-12">
        <OnboardingChecklist />
      </div>

      <section className="container-page mt-16" aria-labelledby="explore-title">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">Explore</p>
            <h2 id="explore-title" className="text-2xl font-bold">
              Get to know Esyasoft
            </h2>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <ExploreCard
            to="/learn"
            image={workspace}
            eyebrow="Learn & Work"
            title="Business & technology"
            text="Five business verticals and the technology behind them."
          />
          <ExploreCard
            to="/life#gcc"
            image={bedroom}
            eyebrow="Life at the GCC"
            title="Where you’ll stay"
            text="Real photos of your accommodation and campus."
          />
          <ExploreCard
            to="/life"
            image={recreation}
            eyebrow="Life & Culture"
            title="Culture & network"
            text="Values, people and how the workplace runs."
          />
          <ExploreCard
            to="/life#welcome-kit"
            image={welcomeKitImage}
            eyebrow="Welcome kit"
            title="What’s in the box"
            text="Your official T-shirt, notebook and more."
          />
        </div>
      </section>
    </div>
  )
}
