import { Link } from 'react-router-dom'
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
      { id: 'policies', label: 'Policies & documents' },
      { id: 'contacts', label: 'Contacts' },
    ],
  },
]

export default function Footer() {
  const { hasPage, hasSection } = useGuide()
  return (
    <footer className="relative mt-24 overflow-hidden bg-esy-dark text-white/70">
      <div className="grid-motif pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-page relative pt-14 pb-6">
        <nav aria-label="Site map" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {SITE_MAP.filter((page) => hasPage(page.to)).map((page) => {
            const sections = page.sections.filter((s) => hasSection(s.id))
            return (
              <div key={page.to}>
                <Link to={page.to} className="text-sm font-semibold text-white transition hover:text-esy-green-accent">
                  {page.label}
                </Link>
                {sections.length > 0 && (
                  <ul className="mt-3 space-y-2 text-sm">
                    {sections.map((s) => (
                      <li key={s.id}>
                        <Link to={`${page.to}#${s.id}`} className="transition hover:text-esy-green-accent">
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </nav>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>{company.name} · {company.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
