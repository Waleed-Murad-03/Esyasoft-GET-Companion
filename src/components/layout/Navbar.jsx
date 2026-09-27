import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logo from '../../assets/images/esyasoft-logo.jpeg'
import { useProgress } from '../../context/progress'
import { ProgressRing } from '../ui/primitives'

export const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/journey', label: 'My 90 Days' },
  { to: '/onboarding', label: 'Onboarding' },
  { to: '/learn', label: 'Learn & Work' },
  { to: '/life', label: 'Life & Culture' },
  { to: '/resources', label: 'Resources' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const { journey } = useProgress()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const dayLabel =
    journey.phase === 'before' ? 'Starts soon' : journey.phase === 'after' ? '90 days complete' : `Day ${journey.currentDay} of 90`

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/90 backdrop-blur-md transition-shadow ${
        scrolled ? 'border-esy-border shadow-[0_4px_20px_-12px_rgba(36,38,35,0.18)]' : 'border-transparent'
      }`}
    >
      <nav className="container-page flex h-[68px] items-center justify-between gap-6" aria-label="Main">
        <Link to="/" className="flex items-center gap-3 rounded-lg" aria-label="Esyasoft GET Companion — Home">
          <img src={logo} alt="Esyasoft" className="h-9 w-auto mix-blend-multiply sm:h-10" />
          <span className="hidden border-l border-esy-border pl-3 text-[13px] font-semibold leading-tight text-esy-charcoal sm:block">
            GET
            <br />
            <span className="font-medium text-esy-muted">Companion</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive ? 'text-esy-dark' : 'text-esy-muted hover:bg-esy-background hover:text-esy-charcoal'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute inset-x-3 -bottom-[15px] h-[2px] rounded-full bg-esy-green transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            to="/journey"
            className="hidden items-center gap-2 rounded-full border border-esy-border bg-white py-1 pl-1 pr-3 text-xs font-semibold text-esy-charcoal transition hover:border-esy-green/40 sm:flex"
          >
            <ProgressRing value={journey.percent} size={26} stroke={3.5} />
            {dayLabel}
          </Link>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-xl border border-esy-border text-esy-charcoal lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="animate-fade-in border-t border-esy-border bg-white lg:hidden">
          <ul className="container-page flex flex-col py-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium ${
                      isActive ? 'bg-esy-green-pale text-esy-green-dark' : 'text-esy-charcoal'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="mt-2 border-t border-esy-border px-3 pt-3 text-xs font-medium text-esy-muted sm:hidden">
              {dayLabel} · {journey.percent}% complete
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
