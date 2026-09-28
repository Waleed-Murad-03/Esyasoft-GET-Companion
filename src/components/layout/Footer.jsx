import { Link } from 'react-router-dom'
import logo from '../../assets/images/esyasoft-logo.jpeg'
import { company } from '../../data/companyData'
import { useGuide } from '../../context/guide'

/** Footer site map: each page and the sections on it (anchors match the section ids). */
const SITE_MAP = [
  { to: '/', label: 'Home', sections: [] },
  { to: '/journey', label: 'My 90 Days', sections: [{ id: 'phases', label: 'Programme phases' }] },
  {
    to: '/onboarding',
    label: 'Onboarding',
    sections: [
      { id: 'travel', label: 'Travel and arrival' },
      { id: 'welcome-kit', label: 'Welcome kit and laptop' },
      { id: 'zoho', label: 'Zoho platform' },
    ],
  },
  {
    to: '/learn',
    label: 'Learn & Work',
    sections: [
      { id: 'verticals', label: 'Business verticals' },
      { id: 'global-presence', label: 'Global presence' },
      { id: 'technology', label: 'Technology stack' },
      { id: 'journey-lead', label: 'Where your journey could lead' },
    ],
  },
  {
    to: '/life',
    label: 'Life & Culture',
    sections: [
      { id: 'gcc', label: 'Campus and accommodation' },
      { id: 'daily-life', label: 'A typical weekday' },
      { id: 'guidelines', label: 'Rules of conduct' },
      { id: 'explore-nearby', label: 'Explore nearby' },
    ],
  },
  {
    to: '/resources',
    label: 'Resources',
    sections: [
      { id: 'benefits', label: 'Benefits' },
      { id: 'contacts', label: 'Who to contact' },
    ],
  },
]

export default function Footer() {
  const { hasPage } = useGuide()
  return (
    <footer className="relative mt-24 overflow-hidden bg-esy-dark text-white/70">
      <div className="grid-motif pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-page relative grid gap-10 py-14 lg:grid-cols-[1fr_2.6fr]">
        <div>
          <div className="inline-flex rounded-xl bg-white px-4 py-3">
            <img src={logo} alt="Esyasoft" className="h-9 w-auto" />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Joining a new company can be overwhelming. The GET Companion guides every Graduate Engineer Trainee from arrival and onboarding through their first 90 days — today, what comes
            next, where Esyasoft operates, life at the GCC and where to get trusted help.
          </p>
        </div>
        <nav aria-label="Site map" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
          {SITE_MAP.filter((page) => hasPage(page.to)).map((page) => (
            <div key={page.to}>
              <Link to={page.to} className="text-sm font-semibold text-white transition hover:text-esy-green-accent">
                {page.label}
              </Link>
              {page.sections.length > 0 && (
                <ul className="mt-3 space-y-2 text-sm">
                  {page.sections.map((s) => (
                    <li key={s.id}>
                      <Link to={`${page.to}#${s.id}`} className="transition hover:text-esy-green-accent">
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>      </div>
      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>{company.name} · {company.tagline}</p>
          <p>GET Companion — onboarding prototype. Progress is stored on this device only.</p>
        </div>
      </div>
    </footer>
  )
}
