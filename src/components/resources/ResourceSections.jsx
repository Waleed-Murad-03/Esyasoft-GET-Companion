import { HeartPulse, Users, PiggyBank, Wallet, Mail, Phone, ArrowUpRight, Plane, ShieldCheck, Info } from 'lucide-react'
import { salary, protectionBenefits } from '../../data/benefitsData'
import { contacts } from '../../data/contacts'
import { tools } from '../../data/links'
import { useProgress } from '../../context/progress'
import { parseISO } from '../../lib/dates'
import { NotConfigured } from '../ui/primitives'

/* ─────────────────────────── Benefits ─────────────────────────── */
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** Mini month calendar that highlights the last working day (Mon–Fri) — illustrates the salary credit rule. */
function SalaryMonth() {
  const { today } = useProgress()
  const ref = parseISO(today.iso)
  const y = ref.getFullYear()
  const m = ref.getMonth()
  const daysInMonth = new Date(y, m + 1, 0).getDate()
  let lastWorking = daysInMonth
  while ([0, 6].includes(new Date(y, m, lastWorking).getDay())) lastWorking--
  const offset = (new Date(y, m, 1).getDay() + 6) % 7
  const cells = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)]

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
      <p className="mb-3 text-xs font-semibold text-white/70">
        {MONTHS[m]} {y}
      </p>
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold uppercase text-white/35">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1 text-center text-[11px] tabular-nums">
        {cells.map((d, i) =>
          d ? (
            <span
              key={i}
              className={`flex aspect-square items-center justify-center rounded-md ${
                d === lastWorking ? 'bg-esy-green font-bold text-white shadow-glow' : i % 7 > 4 ? 'text-white/25' : 'text-white/60'
              }`}
            >
              {d}
            </span>
          ) : (
            <span key={i} />
          ),
        )}
      </div>
      <p className="mt-3 flex items-center gap-2 text-[11px] text-white/60">
        <span className="size-2.5 rounded-sm bg-esy-green" aria-hidden="true" /> Last working day this month
      </p>
    </div>
  )
}

const protectionIcons = { health: HeartPulse, parents: Users, nps: PiggyBank }

export function Benefits() {
  return (
    <div className="grid overflow-hidden rounded-3xl border border-esy-border bg-white shadow-card lg:grid-cols-[1fr_1.25fr]">
      {/* Salary */}
      <div className="relative overflow-hidden bg-esy-dark p-7 text-white sm:p-8">
        <div className="grid-motif pointer-events-none absolute inset-0" />
        <div className="relative grid gap-6 sm:grid-cols-[1fr_200px] lg:grid-cols-1 xl:grid-cols-[1fr_200px]">
          <div>
            <span className="flex size-11 items-center justify-center rounded-xl bg-esy-green text-white">
              <Wallet className="size-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-xl font-extrabold uppercase tracking-wide text-white">{salary.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/75">{salary.description}</p>
          </div>
          <SalaryMonth />
        </div>
      </div>

      {/* Protection & savings */}
      <div className="p-7 sm:p-8">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="size-5 text-esy-green" aria-hidden="true" />
          <h3 className="text-[13px] font-bold uppercase tracking-[0.12em] text-esy-charcoal">Cover & savings</h3>
        </div>
        <ul className="mt-5 divide-y divide-esy-border">
          {protectionBenefits.map((b, i) => {
            const Icon = protectionIcons[b.id]
            return (
              <li key={b.id} className="group flex items-center gap-5 py-5 first:pt-0 last:pb-0">
                <span
                  className={`flex size-14 shrink-0 items-center justify-center rounded-2xl transition ${
                    i === 0 ? 'bg-esy-green text-white' : i === 1 ? 'bg-esy-green-light text-esy-green-dark' : 'border border-esy-green-light bg-esy-green-pale text-esy-green'
                  }`}
                >
                  <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-base font-bold uppercase tracking-wide text-esy-dark">{b.title}</p>
                  <p className="mt-0.5 text-sm text-esy-text">{b.description}</p>
                </div>
              </li>
            )
          })}
        </ul>
        <p className="mt-6 flex items-start gap-2 border-t border-esy-border pt-4 text-xs text-esy-muted">
          <Info className="mt-px size-3.5 shrink-0" aria-hidden="true" />
          Coverage amounts, policy terms and eligibility are shared by HR.
        </p>
      </div>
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
  const missing = contacts.some((c) => !c.email || !c.phone)
  return (
    <div>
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
              <p className="mt-0.5 text-sm font-medium text-esy-green-dark">{c.role}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-esy-text">{c.description}</p>
              <div className="mt-5 flex gap-2 border-t border-esy-border pt-5">
                <ContactAction kind="email" value={c.email} />
                <ContactAction kind="phone" value={c.phone} />
              </div>
            </article>
          )
        })}
      </div>
      {missing && <p className="mt-4 text-xs text-esy-muted">Email addresses and phone numbers will be added by the programme team.</p>}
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
