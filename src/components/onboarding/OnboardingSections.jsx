import { Link } from 'react-router-dom'
import {
  Plane, Home as HomeIcon, Route, MapPinned, Building2, BedDouble, Flag, Globe2, MapPin, ArrowRight, Gift, Presentation,
  LayoutGrid, Clock, Shirt, Laptop, ShieldCheck, CalendarCheck2, CalendarX2, PartyPopper, Info, ArrowUpRight, Briefcase,
  FileText, Contact, Check,
} from 'lucide-react'
import { beforeYouJoin, dayOne } from '../../data/onboardingData'
import { travelAudiences, arrivalJourney, travelContactIds } from '../../data/travelData'
import { contacts } from '../../data/contacts'
import { externalLinks } from '../../data/links'
import { dailySchedule, dressCode } from '../../data/guidelinesData'
import { welcomeKitImage, welcomeKitItems, companyLaptop } from '../../data/accommodationData'
import { useProgress } from '../../context/progress'
import { CheckMark, IconTile, ProgressRing } from '../ui/primitives'

/* ─────────────────────────── Before you join ─────────────────────────── */
const beforeIcons = { travel: Plane, documents: FileText, contacts: Contact, company: Briefcase }

export function BeforeYouJoin() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {beforeYouJoin.map((b) => {
        const Icon = beforeIcons[b.id]
        const content = (
          <>
            <IconTile icon={Icon} tone="green" />
            <div className="min-w-0 flex-1">
              <p className="flex items-center justify-between gap-2 text-[15px] font-semibold text-esy-dark">
                {b.title}
                <ArrowRight className="size-4 shrink-0 text-esy-muted transition group-hover:translate-x-0.5 group-hover:text-esy-green" />
              </p>
              <p className="mt-1 text-sm leading-relaxed text-esy-text">{b.text}</p>
            </div>
          </>
        )
        const cls = 'group card card-hover flex gap-4 p-5'
        return b.to.startsWith('#') ? (
          <a key={b.id} href={b.to} className={cls}>
            {content}
          </a>
        ) : (
          <Link key={b.id} to={b.to} className={cls}>
            {content}
          </Link>
        )
      })}
    </div>
  )
}

/* ─────────────────────────── Travel & arrival ─────────────────────────── */
const journeyIcons = { home: HomeIcon, arranged: Route, arrival: MapPinned, gcc: Building2, stay: BedDouble, begin: Flag }

export function TravelArrival() {
  const travelContacts = contacts.filter((c) => travelContactIds.includes(c.id))
  return (
    <div className="space-y-5">
      {/* Visual journey */}
      <div className="relative overflow-hidden rounded-3xl bg-esy-dark p-6 text-white sm:p-8">
        <div className="grid-motif pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full bg-esy-green/20 blur-3xl" />
        <p className="relative text-xs font-semibold uppercase tracking-[0.16em] text-esy-green-accent">Your journey to the GCC</p>
        <ol className="relative mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0">
          {arrivalJourney.map((step, i) => {
            const Icon = journeyIcons[step.id]
            const last = i === arrivalJourney.length - 1
            return (
              <li key={step.id} className="relative flex items-start gap-3 lg:flex-col lg:items-center lg:px-2 lg:text-center">
                {!last && (
                  <span
                    className="absolute left-[calc(50%+26px)] right-[calc(-50%+26px)] top-[22px] hidden border-t-2 border-dashed border-esy-green/50 lg:block"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full ${
                    last ? 'bg-esy-green text-white shadow-glow' : 'border border-white/15 bg-white/10 text-esy-green-accent'
                  }`}
                >
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="lg:mt-3">
                  <span className="block text-sm font-semibold text-white">{step.label}</span>
                  <span className="mt-0.5 block text-xs text-white/55">{step.detail}</span>
                </span>
              </li>
            )
          })}
        </ol>
      </div>

      {/* Audiences */}
      <div className="grid gap-4 md:grid-cols-2">
        {travelAudiences.map((a) => (
          <article key={a.id} className="card relative overflow-hidden p-6">
            <div className="dot-motif pointer-events-none absolute -right-8 -top-8 size-36 [mask-image:radial-gradient(circle,black,transparent_70%)]" />
            <div className="relative flex items-center gap-3">
              <IconTile icon={a.id === 'india' ? MapPin : Globe2} tone="solid" />
              <h3 className="text-lg font-bold">{a.title}</h3>
            </div>
            <p className="relative mt-4 text-[15px] leading-relaxed text-esy-text">{a.summary}</p>
          </article>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-esy-green-light bg-esy-green-pale p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2.5 text-sm text-esy-green-dark">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            Travel questions? Contact{' '}
            <strong>{travelContacts.map((c) => c.name).join(' or ')}</strong> from the Travel & Logistics team.
          </span>
        </p>
        <Link to="/resources#contacts" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-esy-green-dark hover:text-esy-green">
          Who to contact <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  )
}

/* ─────────────────────────── Day 1 ─────────────────────────── */
const dayOneIcons = { orientation: Presentation, zoho: LayoutGrid, time: Clock }

export function DayOne() {
  return (
    <div className="space-y-5">
    <div className="card overflow-hidden">
      <ol className="grid divide-y divide-esy-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {dayOne.map((d, i) => {
          const Icon = dayOneIcons[d.id]
          return (
            <li key={d.id} className="p-5">
              <IconTile icon={Icon} tone={i === 0 ? 'solid' : 'green'} size="sm" />
              <p className="mt-4 text-[15px] font-semibold text-esy-dark">{d.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-esy-text">{d.text}</p>
            </li>
          )
        })}
      </ol>
      <Link
        to="/journey?day=1"
        className="flex items-center justify-between gap-3 border-t border-esy-border bg-esy-background/60 px-5 py-3.5 text-sm font-semibold text-esy-green-dark transition hover:bg-esy-green-pale"
      >
        See Day 1 in your 90-day journey <ArrowRight className="size-4" />
      </Link>
    </div>
    <DayOneEssentials />
    </div>
  )
}

/* ─────────────────────────── Day-one essentials ─────────────────────────── */
function DayOneEssentials() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
      {/* Welcome kit */}
      <div className="card grid overflow-hidden md:grid-cols-[1.15fr_1fr]">
        <div className="bg-white p-4 sm:p-6">
          <img src={welcomeKitImage} alt="The Esyasoft welcome kit" loading="lazy" className="mx-auto w-full rounded-xl" />
        </div>
        <div className="flex flex-col justify-center border-t border-esy-border bg-esy-background/50 p-6 md:border-l md:border-t-0">
          <div className="flex items-center gap-3">
            <IconTile icon={Gift} tone="solid" size="sm" />
            <h3 className="text-lg font-bold">Welcome kit</h3>
          </div>
          <ul className="mt-5 space-y-2.5">
            {welcomeKitItems.map((item) => (
              <li key={item.label} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full bg-esy-green text-white">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-sm text-esy-charcoal">
                  {item.label}
                  {item.note && (
                    <span className="ml-1.5 whitespace-nowrap rounded-full bg-esy-green-light px-1.5 py-0.5 text-[10px] font-semibold text-esy-green-dark">
                      {item.note}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Company laptop */}
      <div className="relative flex flex-col overflow-hidden rounded-2xl bg-esy-dark p-7 text-white">
        <div className="grid-motif pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-esy-green/25 blur-3xl" />
        <div className="relative mx-auto mt-2 w-full max-w-[260px]" aria-hidden="true">
          <div className="rounded-t-xl border border-white/15 bg-white/[0.06] p-2.5">
            <div className="grid aspect-[16/10] place-items-center rounded-md bg-gradient-to-br from-esy-green/40 to-esy-green/5">
              <Laptop className="size-12 text-white/85" strokeWidth={1.25} />
            </div>
          </div>
          <div className="mx-[-8%] h-3 rounded-b-xl border border-t-0 border-white/15 bg-white/10" />
        </div>
        <div className="relative mt-auto pt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-esy-green-accent">Provided</p>
          <h3 className="mt-1 text-xl font-bold text-white">{companyLaptop.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-white/70">{companyLaptop.text}</p>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────── Checklists ─────────────────────────── */
export function ChecklistGroup({ group, aside }) {
  const { tasks, toggleTask } = useProgress()
  const done = group.tasks.filter((t) => tasks[t.id]).length
  const pct = Math.round((done / group.tasks.length) * 100)
  return (
    <div className={`grid gap-5 ${aside ? 'lg:grid-cols-[1.5fr_1fr]' : ''}`}>
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between gap-4 border-b border-esy-border px-5 py-4">
          <p className="text-sm text-esy-text">{group.description}</p>
          <div className="flex shrink-0 items-center gap-2.5">
            <ProgressRing value={pct} size={40} stroke={4}>
              <span className="text-[10px] font-bold tabular-nums text-esy-dark">{done}/{group.tasks.length}</span>
            </ProgressRing>
          </div>
        </div>
        <ol>
          {group.tasks.map((t, i) => {
            const checked = !!tasks[t.id]
            return (
              <li key={t.id} className="border-b border-esy-border last:border-b-0">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() => toggleTask(t.id)}
                  className="flex w-full items-center gap-4 px-5 py-3.5 text-left transition hover:bg-esy-background/70"
                >
                  <span className="w-5 text-right text-xs font-bold tabular-nums text-esy-muted">{i + 1}</span>
                  <CheckMark checked={checked} />
                  <span className="min-w-0">
                    <span className={`block text-[15px] font-medium transition ${checked ? 'text-esy-muted line-through decoration-esy-muted/50' : 'text-esy-dark'}`}>
                      {t.label}
                    </span>
                    {t.detail && <span className="block text-xs text-esy-muted">{t.detail}</span>}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
      {aside}
    </div>
  )
}

export function ZohoAside() {
  const uses = [
    { icon: CalendarCheck2, label: 'Attendance' },
    { icon: CalendarX2, label: 'Leave' },
    { icon: PartyPopper, label: 'Holidays' },
  ]
  return (
    <div className="relative overflow-hidden rounded-2xl bg-esy-dark p-6 text-white">
      <div className="grid-motif pointer-events-none absolute inset-0" />
      <div className="relative flex h-full flex-col">
        <h3 className="text-lg font-bold text-white">Zoho is also used for</h3>
        <ul className="mt-5 grid grid-cols-3 gap-2.5">
          {uses.map((u) => (
            <li key={u.label} className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-2 py-4 text-center">
              <u.icon className="size-5 text-esy-green-accent" strokeWidth={1.75} aria-hidden="true" />
              <span className="text-xs font-semibold text-white">{u.label}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-white/55">
          <Info className="mt-px size-3.5 shrink-0" aria-hidden="true" />
          The GET Companion doesn’t connect to Zoho. Use the onboarding link shared with you.
        </p>
        <div className="mt-auto pt-5">
          {externalLinks.zoho ? (
            <a href={externalLinks.zoho} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Open Zoho <ArrowUpRight className="size-4" />
            </a>
          ) : (
            <span className="inline-flex items-center rounded-full border border-dashed border-white/20 px-3 py-1 text-[11px] font-medium text-white/50">
              Zoho link to be configured
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────── Workplace essentials ─────────────────────────── */
export function WorkplaceEssentials() {
  const items = [
    { icon: Clock, title: 'Timings', text: `Sessions start at ${dailySchedule.start}, ${dailySchedule.workingDays}.`, to: '/life#daily-life' },
    { icon: Shirt, title: 'Dress code', text: `${dressCode[0].what} on ${dressCode[0].when}, then ${dressCode[1].what.toLowerCase()}.`, to: '/life#daily-life' },
    { icon: ShieldCheck, title: 'Campus guidelines', text: 'Sign-out, return timings, overnight stays and conduct.', to: '/life#guidelines' },
  ]
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {items.map((it) => (
        <Link key={it.title} to={it.to} className="group card card-hover flex flex-col p-5">
          <IconTile icon={it.icon} tone="green" size="sm" />
          <p className="mt-4 text-[15px] font-semibold text-esy-dark">{it.title}</p>
          <p className="mt-1 flex-1 text-sm leading-relaxed text-esy-text">{it.text}</p>
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-esy-green-dark">
            Details <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
          </span>
        </Link>
      ))}
    </div>
  )
}

/* ─────────────────────────── Ready to begin ─────────────────────────── */
export function ReadyToBegin() {
  const { tasksDone, tasksTotal } = useProgress()
  const complete = tasksDone === tasksTotal
  return (
    <div className="relative overflow-hidden rounded-3xl bg-esy-green p-7 text-white sm:p-10">
      <div className="grid-motif pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -bottom-20 -right-10 size-64 rounded-full border border-white/15" />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h3 className="text-2xl font-extrabold text-white sm:text-3xl">{complete ? 'You’re ready to begin.' : 'Almost ready to begin.'}</h3>
          <p className="mt-2 text-[15px] text-white/85">
            {complete
              ? 'Your onboarding checklist is complete. Your 90-day journey is mapped out day by day.'
              : `${tasksDone} of ${tasksTotal} onboarding items complete. Your 90-day journey is mapped out day by day.`}
          </p>
        </div>
        <Link to="/journey" className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-white px-5 py-3 text-sm font-semibold text-esy-green-dark transition hover:bg-esy-green-pale md:self-auto">
          View your 90-day journey <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  )
}
