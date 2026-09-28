import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, ClipboardList, Clock, Coffee, Shirt, UtensilsCrossed } from 'lucide-react'
import HeroDashboard from '../components/home/HeroDashboard'
import { ProgressOverview, QuickActions, UpcomingCard } from '../components/home/DashboardWidgets'
import { useProgress } from '../context/progress'
import { useGuide } from '../context/guide'
import { dailySchedule, dressCode } from '../data/guidelinesData'
import { gallery, gccImage, welcomeKitImage } from '../data/accommodationData'

function DayAtAGlance() {
  const { journey } = useProgress()
  const earlyDays = journey.phase === 'before' || (journey.phase === 'during' && journey.currentDay <= 2)
  const dress = earlyDays ? dressCode[0] : dressCode[1]
  const rows = [
    { icon: Clock, label: 'Sessions start', value: dailySchedule.start },
    { icon: Coffee, label: 'Tea breaks', value: '2 × ~20 min' },
    { icon: UtensilsCrossed, label: 'Lunch', value: '~1 hour' },
    { icon: Shirt, label: 'Dress code', value: dress.what },
  ]
  return (
    <article className="card flex flex-col p-6">
      <h2 className="mb-5 text-lg font-bold">Your day at a glance</h2>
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
      <Link to="/life#daily-life" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-esy-green-dark hover:text-esy-green">
        Daily life & guidelines <ArrowRight className="size-4" />
      </Link>
    </article>
  )
}

function ExploreCard({ to, image, eyebrow, title, text }) {
  return (
    <Link to={to} className="group card card-hover overflow-hidden">
      <div className="aspect-[16/9] overflow-hidden bg-esy-background">
        <img src={image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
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

const img = (id) => gallery.find((g) => g.id === id).src

/** Employee Guide hero: a plain welcome with the two main starting points. */
function EmployeeHero() {
  return (
    <section className="container-page pt-6 sm:pt-8" aria-labelledby="hero-title">
      <div className="relative isolate overflow-hidden rounded-3xl bg-esy-dark p-6 text-white sm:p-10">
        <img src={gccImage} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-[65%_center] opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-esy-dark via-esy-dark/90 to-esy-dark/40" />
        <div className="grid-motif absolute inset-0 -z-10 opacity-60" />
        <h1 id="hero-title" className="text-[32px] font-extrabold leading-[1.1] text-white sm:text-[44px]">
          Welcome to <span className="text-esy-green-accent">Esyasoft</span>
        </h1>
        <p className="mt-3 max-w-lg text-base leading-relaxed text-white/75">Everything you need to get started: onboarding, the business and who to contact.</p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link to="/onboarding" className="btn-primary">
            <ClipboardList className="size-4" /> Start onboarding
          </Link>
          <Link to="/learn" className="btn-ghost-light">
            <BookOpen className="size-4" /> Explore the business
          </Link>
        </div>
      </div>
    </section>
  )
}

const exploreCards = [
  { to: '/learn', image: () => img('workspace'), eyebrow: 'Learn & Work', title: 'Business & technology', text: 'Verticals, technology and where Esyasoft operates.' },
  { to: '/life#gcc', image: () => img('bedroom'), eyebrow: 'Life at the GCC', title: 'Where you’ll stay', text: 'Real photos of your accommodation and campus.' },
  { to: '/onboarding#welcome-kit', image: () => welcomeKitImage, eyebrow: 'Day-one essentials', title: 'Welcome kit & laptop', text: 'Your official T-shirt, company laptop and more.' },
  { to: '/life#explore-nearby', image: () => img('recreation'), eyebrow: 'Weekends', title: 'Beyond the campus', text: 'City transport and places to explore nearby.' },
]
export default function Home() {
  const { guide, hasPage } = useGuide()
  const isGet = guide.id === 'get'
  const cards = exploreCards.filter((c) => hasPage(c.to))
  return (
    <div className="animate-fade-up">
      {isGet ? <HeroDashboard /> : <EmployeeHero />}

      {isGet && (
        <div className="container-page mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <UpcomingCard />
          <DayAtAGlance />
          <div className="md:col-span-2 lg:col-span-1">
            <ProgressOverview />
          </div>
        </div>
      )}

      <div className="container-page mt-12">
        <QuickActions />
      </div>

      <section className="container-page mt-16" aria-labelledby="explore-title">
        <p className="eyebrow mb-2">Explore</p>
        <h2 id="explore-title" className="mb-6 text-2xl font-bold">
          Get to know Esyasoft
        </h2>
        <div className={`grid gap-5 sm:grid-cols-2 ${cards.length > 2 ? 'lg:grid-cols-4' : ''}`}>
          {cards.map((c) => (
            <ExploreCard key={c.to} to={c.to} image={c.image()} eyebrow={c.eyebrow} title={c.title} text={c.text} />
          ))}
        </div>
      </section>
    </div>
  )
}