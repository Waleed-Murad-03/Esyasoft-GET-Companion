import { Clock, CalendarDays, Sun, Shirt, Briefcase, Home, Building2, Gift, Check } from 'lucide-react'
import { values, cultureThemes, network, networkingActivities } from '../../data/cultureData'
import { dailySchedule, dressCode, conductRules } from '../../data/guidelinesData'
import { welcomeKitImage, welcomeKitItems } from '../../data/accommodationData'
import { IconTile } from '../ui/primitives'

/* ─────────────────────────── Values ─────────────────────────── */
export function ValuesSection() {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        {values.map((v, i) => (
          <article
            key={v.id}
            className={`group relative overflow-hidden rounded-3xl p-7 transition duration-300 ${
              i === 1 ? 'bg-esy-green text-white' : 'card card-hover'
            }`}
          >
            {i === 1 && <div className="grid-motif pointer-events-none absolute inset-0 opacity-70" />}
            <div className="relative">
              <IconTile icon={v.icon} tone={i === 1 ? 'light' : 'green'} size="lg" />
              <h3 className={`mt-8 text-2xl font-extrabold uppercase tracking-wide ${i === 1 ? 'text-white' : ''}`}>{v.title}</h3>
              <p className={`mt-2 text-[15px] leading-relaxed ${i === 1 ? 'text-white/85' : 'text-esy-text'}`}>{v.description}</p>
            </div>
          </article>
        ))}
      </div>
      <ul className="mt-6 flex flex-wrap justify-center gap-2">
        {cultureThemes.map((t) => (
          <li key={t} className="chip px-3.5 py-1.5 text-[13px]">
            <span className="size-1.5 rounded-full bg-esy-green" aria-hidden="true" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ─────────────────────────── Network ─────────────────────────── */
export function NetworkSection() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr]">
      <div className="card p-6 sm:p-7">
        <h3 className="text-lg font-bold">Meet your network</h3>
        <p className="mt-1 text-sm text-esy-muted">The people who will support you through the programme.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {network.map((n) => (
            <li key={n.id} className="flex gap-3.5 rounded-2xl border border-esy-border p-4 transition hover:border-esy-green/30">
              <IconTile icon={n.icon} tone="green" />
              <div>
                <p className="text-[15px] font-semibold text-esy-dark">{n.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-esy-muted">{n.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative overflow-hidden rounded-2xl bg-esy-dark p-6 text-white sm:p-7">
        <div className="grid-motif pointer-events-none absolute inset-0" />
        <div className="relative">
          <h3 className="text-lg font-bold text-white">Connect & collaborate</h3>
          <p className="mt-1 text-sm text-white/60">Ways you’ll build relationships during the programme.</p>
          <ul className="mt-6 space-y-2.5">
            {networkingActivities.map((a) => (
              <li key={a.id} className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                <IconTile icon={a.icon} tone="light" size="sm" />
                <div>
                  <p className="text-sm font-semibold text-white">{a.title}</p>
                  <p className="text-xs text-white/55">{a.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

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
    { icon: Building2, title: 'Train & live on one campus', text: 'Training and residential accommodation are within the same GCC campus.' },
    { icon: Home, title: 'No daily commute', text: 'Your room, the cafeteria and your sessions are all in the same place.' },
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

/* ─────────────────────────── Welcome kit ─────────────────────────── */
export function WelcomeKit() {
  return (
    <div className="card grid overflow-hidden lg:grid-cols-[1.15fr_1fr]">
      <div className="relative bg-white p-4 sm:p-8">
        <img src={welcomeKitImage} alt="The Esyasoft welcome kit" loading="lazy" className="mx-auto w-full max-w-xl rounded-xl" />
      </div>
      <div className="flex flex-col justify-center border-t border-esy-border bg-esy-background/50 p-6 sm:p-10 lg:border-l lg:border-t-0">
        <IconTile icon={Gift} tone="solid" />
        <h3 className="mt-5 text-2xl font-bold">Your welcome kit</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-esy-text">
          Everything you need to start your GET journey — including the official T-shirt you’ll wear on Days 1–2.
        </p>
        <ul className="mt-6 space-y-3">
          {welcomeKitItems.map((item) => (
            <li key={item.label} className="flex items-start gap-3">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-esy-green text-white">
                <Check className="size-3" strokeWidth={3} aria-hidden="true" />
              </span>
              <span className="text-[15px] text-esy-charcoal">
                {item.label}
                {item.note && (
                  <span className="ml-2 rounded-full bg-esy-green-light px-2 py-0.5 text-[11px] font-semibold text-esy-green-dark">
                    {item.note}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
