import {
  Clock, CalendarDays, Sun, Shirt, Briefcase, Home, Building2, Check, Laptop, Bus, MapPin, Waves, TreePalm, Droplets, Sunset, Gift,
} from 'lucide-react'
import { dailySchedule, dressCode, conductRules } from '../../data/guidelinesData'
import { welcomeKitImage, welcomeKitItems, companyLaptop, gccFacts } from '../../data/accommodationData'
import { places, weekendTransport } from '../../data/placesData'
import { IconTile } from '../ui/primitives'

/* ─────────────────────────── Daily life ─────────────────────────── */
function DayFlow() {
  const styles = {
    session: 'bg-esy-green-light/70 text-esy-green-dark',
    break: 'bg-white border border-dashed border-esy-green/50 text-esy-charcoal',
    lunch: 'bg-esy-green text-white',
  }
  const segments = dailySchedule.flow.filter((f) => f.weight)
  return (
    <div>
      {/* Mobile: stacked timeline */}
      <ol className="space-y-1.5 sm:hidden">
        {dailySchedule.flow.map((s, i) => (
          <li
            key={i}
            className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold ${
              styles[s.kind] || 'bg-esy-dark text-white'
            }`}
          >
            <span>{s.label}</span>
            {s.detail && <span className="font-medium opacity-80">{s.detail}</span>}
          </li>
        ))}
      </ol>
      {/* Tablet & desktop: proportional bar */}
      <div className="hidden items-center gap-3 sm:flex">
        <span className="shrink-0 rounded-lg bg-esy-dark px-2.5 py-1 text-xs font-bold text-white tabular-nums">{dailySchedule.start}</span>
        <div className="flex h-14 min-w-0 flex-1 gap-1.5">
          {segments.map((s, i) => (
            <div
              key={i}
              className={`flex min-w-0 flex-col items-center justify-center rounded-lg px-1 text-center ${styles[s.kind]}`}
              style={{ flex: s.weight }}
            >
              <span className="truncate text-[11px] font-semibold sm:text-xs">{s.label}</span>
              {s.detail && <span className="hidden truncate text-[10px] opacity-80 sm:block">{s.detail}</span>}
            </div>
          ))}
        </div>
        <span className="shrink-0 rounded-lg border border-esy-border bg-white px-2.5 py-1 text-xs font-semibold text-esy-charcoal">
          Varies
        </span>
      </div>
      <p className="mt-3 text-xs text-esy-muted">
        Illustrative shape of a training day. Session timings vary; break durations are approximate.
      </p>
    </div>
  )
}

export function DailyLife() {
  const facts = [
    { icon: Clock, label: 'Start', value: dailySchedule.start },
    { icon: Sun, label: 'End', value: dailySchedule.end },
    { icon: Briefcase, label: 'Working days', value: dailySchedule.workingDays },
    { icon: CalendarDays, label: 'Weekends', value: 'Normally off' },
  ]
  return (
    <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
      <div className="card p-6 sm:p-7">
        <h3 className="text-lg font-bold">A typical day</h3>
        <dl className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="rounded-2xl border border-esy-border bg-esy-background/60 p-4">
              <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-esy-muted">
                <f.icon className="size-3.5 text-esy-green" aria-hidden="true" />
                {f.label}
              </dt>
              <dd className="mt-1.5 text-sm font-semibold leading-snug text-esy-dark">{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6">
          <DayFlow />
        </div>
        <p className="mt-5 border-t border-esy-border pt-4 text-sm text-esy-text">
          <span className="font-semibold text-esy-dark">Breaks:</span> two tea breaks of approximately 20 minutes each and one
          lunch break of approximately 1 hour. <span className="font-semibold text-esy-dark">Weekends:</span> {dailySchedule.weekends}
        </p>
      </div>

      <div className="card p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <IconTile icon={Shirt} tone="green" />
          <h3 className="text-lg font-bold">Dress code</h3>
        </div>
        <ol className="mt-6 space-y-3">
          {dressCode.map((d, i) => (
            <li key={d.when} className={`rounded-2xl p-4 ${i === 0 ? 'bg-esy-dark text-white' : 'border border-esy-border'}`}>
              <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${i === 0 ? 'text-esy-green-accent' : 'text-esy-green'}`}>
                {d.when}
              </p>
              <p className={`mt-1 text-[15px] font-semibold ${i === 0 ? 'text-white' : 'text-esy-dark'}`}>{d.what}</p>
              <p className={`mt-0.5 text-xs ${i === 0 ? 'text-white/60' : 'text-esy-muted'}`}>{d.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

/* ─────────────────────────── Guidelines ─────────────────────────── */
export function Guidelines() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {conductRules.map((r) => (
        <li key={r.id} className="card flex flex-col p-5">
          <span className="flex size-10 items-center justify-center rounded-xl bg-esy-background text-esy-charcoal">
            <r.icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <p className="mt-4 text-[15px] font-semibold text-esy-dark">{r.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-esy-text">{r.text}</p>
        </li>
      ))}
    </ul>
  )
}

/* ─────────────────────────── GCC intro ─────────────────────────── */
export function GccHighlights() {
  const points = [
    { icon: Building2, title: 'Train & live on one campus', text: gccFacts[0] },
    { icon: Home, title: 'No daily commute', text: gccFacts[1] },
  ]
  return (
    <div className="mb-6 grid gap-3 sm:grid-cols-2">
      {points.map((p) => (
        <div key={p.title} className="flex items-start gap-3.5 rounded-2xl border border-esy-green-light bg-esy-green-pale p-4">
          <IconTile icon={p.icon} tone="solid" size="sm" />
          <div>
            <p className="text-[15px] font-semibold text-esy-dark">{p.title}</p>
            <p className="text-sm text-esy-text">{p.text}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ─────────────────────────── Day-one essentials ─────────────────────────── */
export function DayOneEssentials() {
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

/* ─────────────────────────── Weekend transport ─────────────────────────── */
export function WeekendTransport() {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-esy-dark p-7 text-white sm:p-9">
      <div className="grid-motif pointer-events-none absolute inset-0" />
      <div className="relative grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-esy-green-accent">Weekends</p>
          <h3 className="mt-2 text-2xl font-bold text-white">{weekendTransport.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-white/70">{weekendTransport.text}</p>
        </div>
        <div className="flex items-center gap-3" role="img" aria-label={`Route from ${weekendTransport.from} to ${weekendTransport.to}`}>
          <div className="flex shrink-0 flex-col items-center gap-2 text-center">
            <span className="flex size-12 items-center justify-center rounded-full border border-white/15 bg-white/10">
              <Building2 className="size-5 text-esy-green-accent" strokeWidth={1.75} />
            </span>
            <span className="text-xs font-semibold text-white/80">{weekendTransport.from}</span>
          </div>
          <div className="relative mb-6 h-12 flex-1">
            <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-esy-green/60" />
            <span className="bus-drive absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-xl bg-esy-green text-white shadow-glow">
              <Bus className="size-5" />
            </span>
          </div>
          <div className="flex shrink-0 flex-col items-center gap-2 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-esy-green text-white shadow-glow">
              <MapPin className="size-5" strokeWidth={1.75} />
            </span>
            <span className="text-xs font-semibold text-white">{weekendTransport.to}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────── Explore nearby ─────────────────────────── */
const placeIcons = { beach: Waves, island: TreePalm, waterfall: Droplets, sunset: Sunset }

export function ExploreNearby() {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
      {places.map((p, i) => {
        const Icon = placeIcons[p.kind] || MapPin
        const dark = i % 2 === 1
        const lastOdd = i === places.length - 1 && places.length % 2 === 1
        return (
          <li
            key={p.id}
            className={`group relative flex min-h-[200px] flex-col justify-between overflow-hidden rounded-3xl p-5 transition duration-300 hover:-translate-y-1 ${
              dark ? 'bg-esy-dark text-white' : 'border border-esy-green-light bg-esy-green-pale'
            } ${lastOdd ? 'col-span-2 md:col-span-1' : ''}`}
          >
            <span
              className={`pointer-events-none absolute -right-6 -top-6 size-28 rounded-full transition duration-500 group-hover:scale-110 ${
                dark ? 'bg-esy-green/20' : 'bg-esy-green/10'
              }`}
              aria-hidden="true"
            />
            <span className={`relative flex size-12 items-center justify-center rounded-2xl ${dark ? 'bg-esy-green text-white' : 'bg-white text-esy-green shadow-card'}`}>
              <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="relative">
              <p className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${dark ? 'text-esy-green-accent' : 'text-esy-green'}`}>{p.category}</p>
              <p className={`mt-1 text-lg font-bold leading-snug ${dark ? 'text-white' : 'text-esy-dark'}`}>{p.name}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
