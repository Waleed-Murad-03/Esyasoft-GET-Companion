import { HeartPulse, Users, PiggyBank, Wallet, Mail, Phone, ArrowUpRight, Plane, ShieldCheck, Info } from 'lucide-react'
import { salary, protectionBenefits } from '../../data/benefitsData'
import { contacts } from '../../data/contacts'
import { tools } from '../../data/links'
import { IconTile, NotConfigured } from '../ui/primitives'

/* ─────────────────────────── Benefits ─────────────────────────── */
const benefitIcons = { salary: Wallet, health: HeartPulse, parents: Users, nps: PiggyBank }
const benefits = [{ id: 'salary', ...salary }, ...protectionBenefits]

export function Benefits() {
  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((b) => (
          <li key={b.id} className="card card-hover flex flex-col p-6">
            <IconTile icon={benefitIcons[b.id]} tone="solid" size="lg" />
            <h3 className="mt-5 text-lg font-bold text-esy-dark">{b.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-esy-text">{b.description}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-start gap-2 text-xs text-esy-muted">
        <Info className="mt-px size-3.5 shrink-0" aria-hidden="true" />
        Coverage amounts, policy terms and eligibility are shared by HR.
      </p>
    </div>
  )
}

/* ─────────────────────────── Who to contact ─────────────────────────── */
const areaIcon = (area) => (area.startsWith('Travel') ? Plane : ShieldCheck)

function ContactAction({ kind, value }) {
  const Icon = kind === 'email' ? Mail : Phone
  const label = kind === 'email' ? 'Email' : 'Call'
  const primary = kind === 'email'
  if (value)
    return (
      <a
        href={kind === 'email' ? `mailto:${value}` : `tel:${value.replace(/\s/g, '')}`}
        className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
          primary ? 'bg-esy-dark text-white hover:bg-esy-charcoal' : 'bg-esy-background text-esy-charcoal hover:bg-esy-green-pale'
        }`}
        title={value}
      >
        <Icon className={`size-4 ${primary ? 'text-esy-green-accent' : ''}`} /> {label}
      </a>
    )
  return (
    <span
      className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-dashed border-esy-border px-3 py-2.5 text-sm font-semibold text-esy-muted"
      title={`${label} details to be added`}
      aria-disabled="true"
    >
      <Icon className="size-4" /> {label}
    </span>
  )
}

export function WhoToContact() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {contacts.map((c) => {
        const Icon = areaIcon(c.area)
        return (
          <article key={c.id} className="card card-hover flex flex-col p-6">
            <span className="inline-flex items-center gap-1.5 self-start rounded-lg bg-esy-background px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-esy-charcoal">
              <Icon className="size-3.5 text-esy-green" aria-hidden="true" />
              {c.area}
            </span>
            <h3 className="mt-4 text-xl font-extrabold">{c.name}</h3>
            <p className="mt-0.5 flex-1 text-sm font-medium text-esy-green-dark">{c.role}</p>
            <div className="mt-5 flex gap-2 border-t border-esy-border pt-5">
              <ContactAction kind="email" value={c.email} />
              <ContactAction kind="phone" value={c.phone} />
            </div>
          </article>
        )
      })}
    </div>
  )
}
/* ─────────────────────────── Tools ─────────────────────────── */
export function Tools() {
  return (
    <ul className="card divide-y divide-esy-border overflow-hidden">
      {tools.map((t) => (
        <li key={t.id}>
          {t.href ? (
            <a href={t.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-esy-background/60">
              <span>
                <span className="block text-[15px] font-semibold text-esy-dark">{t.label}</span>
                <span className="block text-sm text-esy-muted">{t.description}</span>
              </span>
              <ArrowUpRight className="size-4 text-esy-muted" />
            </a>
          ) : (
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <span>
                <span className="block text-[15px] font-semibold text-esy-dark">{t.label}</span>
                <span className="block text-sm text-esy-muted">{t.description}</span>
              </span>
              <NotConfigured />
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}
