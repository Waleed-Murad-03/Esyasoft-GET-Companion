import { Link } from 'react-router-dom'
import logo from '../../assets/images/esyasoft-logo.jpeg'
import { NAV_ITEMS } from './Navbar'
import { company } from '../../data/companyData'

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-esy-dark text-white/70">
      <div className="grid-motif pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-page relative grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="inline-flex rounded-xl bg-white px-4 py-3">
            <img src={logo} alt="Esyasoft" className="h-9 w-auto" />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Joining a new company can be overwhelming. The GET Companion guides every Graduate Engineer Trainee from arrival and onboarding through their first 90 days — today, what comes
            next, where Esyasoft operates, life at the GCC and where to get trusted help.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">Navigate</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_ITEMS.map((i) => (
              <li key={i.to}>
                <Link to={i.to} className="transition hover:text-esy-green-accent">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">Need help?</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/onboarding" className="transition hover:text-esy-green-accent">Onboarding guide</Link></li>
            <li><Link to="/resources#contacts" className="transition hover:text-esy-green-accent">Who to Contact</Link></li>
            <li><Link to="/resources#benefits" className="transition hover:text-esy-green-accent">Benefits</Link></li>
            <li><Link to="/life#guidelines" className="transition hover:text-esy-green-accent">Campus Guidelines</Link></li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>{company.name} · {company.tagline}</p>
          <p>GET Companion — onboarding prototype. Progress is stored on this device only.</p>
        </div>
      </div>
    </footer>
  )
}
