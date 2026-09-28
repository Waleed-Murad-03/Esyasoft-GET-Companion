import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, BookOpen, ClipboardList } from 'lucide-react'
import HeroDashboard from '../components/home/HeroDashboard'
import { useGuide } from '../context/guide'
import { externalLinks } from '../data/links'
import { gallery, gccImage, welcomeKitImage } from '../data/accommodationData'
import zohoLogo from '../assets/images/zoho-logo.png'
import verticalsImage from '../assets/images/vertical-smart-utility.jpg'
import technologyImage from '../assets/images/vertical-software-ai.jpg'

const img = (id) => gallery.find((g) => g.id === id).src

/** Picture area for the shortcuts without a photo. */
function ZohoVisual() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <img src={zohoLogo} alt="" className="h-full w-auto transition duration-500 group-hover:scale-[1.06]" />
    </div>
  )
}

function CalendarVisual() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <div className="w-24 overflow-hidden rounded-xl border-2 border-esy-dark bg-white text-center transition duration-500 group-hover:scale-[1.06]">
        <p className="bg-esy-green py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">Journey</p>
        <p className="pt-1.5 text-3xl font-extrabold leading-none tabular-nums text-esy-dark">90</p>
        <p className="pb-2 pt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-esy-muted">days</p>
      </div>
    </div>
  )
}

function Shortcut({ item }) {
  const { to, href, image, visual: Visual, title, text } = item
  const inner = (
    <>
      <div className="aspect-[4/3] overflow-hidden border-b border-esy-border bg-esy-background">
        {Visual ? (
          <Visual />
        ) : (
          <img src={image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
        )}
      </div>
      <div className="p-4">
        <p className="flex items-center justify-between gap-2 text-[15px] font-semibold text-esy-dark">
          {title}
          {href ? (
            <ArrowUpRight className="size-4 shrink-0 text-esy-muted transition group-hover:text-esy-green" />
          ) : (
            <ArrowRight className="size-4 shrink-0 text-esy-muted transition group-hover:translate-x-0.5 group-hover:text-esy-green" />
          )}
        </p>
        <p className="mt-1 text-xs text-esy-text">{text}</p>
      </div>
    </>
  )
  const cls = 'group card card-hover overflow-hidden'
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    )
  return (
    <Link to={to} className={cls}>
      {inner}
    </Link>
  )
}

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

const shortcuts = [
  { id: 'zoho', href: externalLinks.zoho, visual: ZohoVisual, title: 'Zoho', text: 'Profile, attendance and leave.' },
  { id: 'calendar', to: '/journey', visual: CalendarVisual, title: 'Calendar', text: 'Your first 90 days, day by day.' },
  { id: 'gcc', to: '/life#gcc', image: img('bedroom'), title: 'Campus & accommodation', text: 'Real photos of where you’ll stay.' },
  { id: 'nearby', to: '/life#explore-nearby', image: img('recreation'), title: 'Explore nearby', text: 'City transport and places to visit.' },
  { id: 'welcome-kit', to: '/onboarding#welcome-kit', image: welcomeKitImage, title: 'Welcome kit', text: 'Your T-shirt, laptop and more.' },
  { id: 'verticals', to: '/learn#verticals', image: verticalsImage, title: 'Business verticals', text: 'What Esyasoft builds and for whom.' },
  { id: 'technology', to: '/learn#technology', image: technologyImage, title: 'Technology stack', text: 'The tools and platforms you’ll work with.' },
]

/** One row on large screens, whatever the number of shortcuts shown. */
const LG_COLS = { 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6', 7: 'lg:grid-cols-7' }

export default function Home() {
  const { guide, hasPage } = useGuide()
  const isGet = guide.id === 'get'
  const items = shortcuts.filter((s) => !s.to || hasPage(s.to))
  return (
    <div className="animate-fade-up">
      {isGet ? <HeroDashboard /> : <EmployeeHero />}

      <section className="container-page mt-12" aria-labelledby="qa-title">
        <h2 id="qa-title" className="mb-4 text-lg font-bold">
          Quick actions
        </h2>
        <div className={`grid grid-cols-2 gap-4 sm:grid-cols-3 ${LG_COLS[items.length] || 'lg:grid-cols-4'}`}>
          {items.map((s) => (
            <Shortcut key={s.id} item={s} />
          ))}
        </div>
      </section>
    </div>
  )
}
