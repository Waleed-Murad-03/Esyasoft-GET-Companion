import {
  HeartPulse, Users, PiggyBank, Wallet, Mail, Phone, Plane, ShieldCheck, Info,
  BookOpen, LifeBuoy, GraduationCap, Laptop, ArrowUpRight,
} from 'lucide-react'
import { salary, protectionBenefits } from '../../data/benefitsData'
import { contacts } from '../../data/contacts'
import { policyDocs } from '../../data/links'
import { IconTile } from '../ui/primitives'

/* ─────────────────────────── Benefits ─────────────────────────── */
const benefitIcons = { salary: Wallet, health: HeartPulse, parents: Users, nps: PiggyBank }
const benefits = [{ id: 'salary', ...salary }, ...protectionBenefits]

export function Benefits() {
  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((b) => (
          <li key={b.id} className="card card-hover flex flex-col p-6">
            <div className="flex min-h-14 items-center gap-3.5">
              <IconTile icon={benefitIcons[b.id]} tone="solid" size="lg" />
              <h3 className="text-lg font-bold leading-snug text-esy-dark">{b.title}</h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-esy-text">{b.description}</p>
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

/* ─────────────────────────── Policies & documents ─────────────────────────── */
const docIcons = { 'hr-manual': BookOpen, medical: HeartPulse, 'zoho-how-to': LifeBuoy, learning: GraduationCap, laptop: Laptop }

export function PolicyDocs() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {policyDocs.map((d) => (
        <li key={d.id}>
          <a
            href={d.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${d.label} (opens in Zoho, new tab)`}
            className="card card-hover group flex h-full flex-col p-5 hover:border-esy-green/50"
          >
            <div className="flex items-start justify-between gap-3">
              <IconTile icon={docIcons[d.id]} />
              <ArrowUpRight
                className="size-5 text-esy-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-esy-green"
                aria-hidden="true"
              />
            </div>
            <h3 className="mt-4 font-bold leading-snug text-esy-dark">{d.label}</h3>
            <p className="mt-1 text-sm leading-relaxed text-esy-text">{d.description}</p>
            <span className="mt-auto pt-4 text-sm font-semibold text-esy-green-dark underline-offset-2 group-hover:text-esy-green group-hover:underline">
              Open in Zoho
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

/* ─────────────────────────── Contacts ─────────────────────────── */
const areaIcon = (area) => (area.startsWith('Travel') ? Plane : ShieldCheck)

function ContactAction({ kind, value }) {
  const Icon = kind === 'email' ? Mail : Phone
  const label = kind === 'email' ? 'Email' : 'Call'
  const primary = kind === 'email'
  const base = 'flex size-10 items-center justify-center rounded-xl transition'
  if (value)
    return (
      <a
        href={kind === 'email' ? `mailto:${value}` : `tel:${value.replace(/\s/g, '')}`}
        className={`${base} ${primary ? 'bg-esy-dark text-esy-green-accent hover:bg-esy-charcoal' : 'bg-esy-background text-esy-charcoal hover:bg-esy-green-pale'}`}
        title={`${label}: ${value}`}
        aria-label={`${label} ${value}`}
      >
        <Icon className="size-4" aria-hidden="true" />
      </a>
    )
  return (
    <span
      className={`${base} cursor-not-allowed border border-dashed border-esy-border text-esy-muted`}
      title={`${label} details to be added`}
      aria-label={`${label} (details to be added)`}
      aria-disabled="true"
      role="img"
    >
      <Icon className="size-4" aria-hidden="true" />
    </span>
  )
}

export function WhoToContact() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {contacts.map((c) => {
        const Icon = areaIcon(c.area)
        return (
          <article key={c.id} className="card card-hover p-6">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-esy-background px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-esy-charcoal">
              <Icon className="size-3.5 text-esy-green" aria-hidden="true" />
              {c.area}
            </span>
            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-xl font-extrabold">{c.name}</h3>
                <p className="mt-0.5 text-sm font-medium text-esy-green-dark">{c.role}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <ContactAction kind="email" value={c.email} />
                <ContactAction kind="phone" value={c.phone} />
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
