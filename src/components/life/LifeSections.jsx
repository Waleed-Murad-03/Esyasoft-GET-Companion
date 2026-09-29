import {
  Building2, Bus, MapPin, Coffee, CarTaxiFront, Smartphone, Footprints, ArrowUpRight,
} from 'lucide-react'
import { dailySchedule, conductRules } from '../../data/guidelinesData'
import { places, cityTransport } from '../../data/placesData'
import { IconTile } from '../ui/primitives'
import tannirbhaviImage from '../../assets/images/places/tannirbhavi-beach.jpg'
import kaupImage from '../../assets/images/places/kaup-lighthouse.jpg'
import stMarysImage from '../../assets/images/places/st-marys-island.webp'
import pilikulaImage from '../../assets/images/places/pilikula.jpg'
import kateelImage from '../../assets/images/places/kateel-temple.jpg'

/* ─────────────────────────── Daily life ─────────────────────────── */
const toMinutes = (t) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}
const formatTime = (min) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`

function DayFlow() {
  const styles = {
    session: 'bg-esy-green-light/70 text-esy-green-dark',
    break: 'bg-white border border-dashed border-esy-green/50 text-esy-green-dark',
    lunch: 'bg-esy-green text-white',
  }
  const { flow } = dailySchedule
  const dayStart = toMinutes(flow[0].from)
  const dayEnd = toMinutes(flow[flow.length - 1].to)
  const pos = (min) => `${((min - dayStart) / (dayEnd - dayStart)) * 100}%`
  const ticks = []
  for (let t = dayStart; t <= dayEnd; t += 60) ticks.push(t)

  return (
    <div>
      {/* Mobile: stacked list */}
      <ol className="space-y-1.5 sm:hidden">
        {flow.map((s, i) => (
          <li key={i} className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold ${styles[s.kind]}`}>
            <span>{s.label}</span>
            <span className="font-medium tabular-nums opacity-80">{`${s.from}–${s.to}`}</span>
          </li>
        ))}
      </ol>
      {/* Tablet & desktop: bar drawn to scale, with a time axis */}
      <div className="hidden sm:block">
        <div className="relative h-14">
          {flow.map((s, i) => {
            const from = toMinutes(s.from)
            const to = toMinutes(s.to)
            return (
              <div
                key={i}
                className="absolute inset-y-0 px-0.5"
                style={{ left: pos(from), width: `calc(${pos(to)} - ${pos(from)})` }}
                title={`${s.label} · ${s.from}–${s.to}`}
              >
                <div className={`flex h-full items-center justify-center rounded-lg ${styles[s.kind]}`}>
                  {s.kind === 'break' ? (
                    <>
                      <Coffee className="size-4 shrink-0" aria-hidden="true" />
                      <span className="sr-only">{s.label}</span>
                    </>
                  ) : (
                    <span className="truncate px-1 text-xs font-semibold">{s.label}</span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        <div className="relative mt-2 h-4 text-[11px] font-medium tabular-nums text-esy-muted" aria-hidden="true">
          {ticks.map((t, i) => (
            <span
              key={t}
              className={`absolute top-0 ${i === 0 ? '' : i === ticks.length - 1 ? '-translate-x-full' : '-translate-x-1/2'}`}
              style={{ left: pos(t) }}
            >
              {formatTime(t)}
            </span>
          ))}
        </div>
      </div>
      <p className="mt-4 flex items-center gap-1.5 text-xs text-esy-muted">
        <Coffee className="size-3.5 text-esy-green" aria-hidden="true" /> Tea break, about 20 minutes. Exact times may vary.
      </p>
    </div>
  )
}

export function DailyLife() {
  return (
    <div className="card p-6 sm:p-7">
      <DayFlow />
    </div>
  )
}
/* ─────────────────────────── Guidelines ─────────────────────────── */
export function Guidelines() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {conductRules.map((r) => (
        <li key={r.id} className="card flex items-center gap-3.5 p-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-esy-background text-esy-charcoal">
            <r.icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <p className="text-sm font-semibold leading-snug text-esy-dark">{r.title}</p>
        </li>
      ))}
    </ul>
  )
}

/* ─────────────────────────── Getting around ─────────────────────────── */
const autoIcons = { uber: Smartphone, stand: Footprints }

export function CityTransport() {
  const { bus, auto } = cityTransport
  return (
    <div className="relative overflow-hidden rounded-3xl bg-esy-dark p-7 text-white sm:p-9">
      <div className="grid-motif pointer-events-none absolute inset-0" />
      <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-white/10">
        {/* Bus */}
        <div className="flex flex-col lg:pr-9">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-esy-green text-white">
              <Bus className="size-5" aria-hidden="true" />
            </span>
            <h3 className="text-xl font-bold text-white">{bus.title}</h3>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-white/70">{bus.text}</p>
          <div className="mt-auto flex items-center gap-3 pt-8" role="img" aria-label={`Leaves ${bus.from} at ${bus.leavesFrom}, leaves ${bus.to} at ${bus.leavesTo}`}>
            <div className="flex shrink-0 flex-col items-center gap-2 text-center">
              <span className="text-xs font-semibold tabular-nums text-esy-green-accent">Leaves at {bus.leavesFrom}</span>
              <span className="flex size-12 items-center justify-center rounded-full border border-white/15 bg-white/10">
                <Building2 className="size-5 text-esy-green-accent" strokeWidth={1.75} />
              </span>
              <span className="text-xs font-semibold text-white/80">{bus.from}</span>
            </div>
            <div className="relative my-6 h-12 flex-1">
              <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-esy-green/60" />
              <span className="bus-drive absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-xl bg-esy-green text-white shadow-glow">
                <Bus className="size-5" />
              </span>
            </div>
            <div className="flex shrink-0 flex-col items-center gap-2 text-center">
              <span className="text-xs font-semibold tabular-nums text-esy-green-accent">Leaves at {bus.leavesTo}</span>
              <span className="flex size-12 items-center justify-center rounded-full bg-esy-green text-white shadow-glow">
                <MapPin className="size-5" strokeWidth={1.75} />
              </span>
              <span className="text-xs font-semibold text-white">{bus.to}</span>
            </div>
          </div>
        </div>

        {/* Auto */}
        <div className="border-t border-white/10 pt-10 lg:border-t-0 lg:pl-9 lg:pt-0">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-esy-green text-white">
              <CarTaxiFront className="size-5" aria-hidden="true" />
            </span>
            <h3 className="text-xl font-bold text-white">{auto.title}</h3>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-white/70">{auto.text}</p>
          <ul className="mt-6 space-y-2.5">
            {auto.options.map((o) => {
              const Icon = autoIcons[o.id]
              return (
                <li key={o.id} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <Icon className="mt-0.5 size-5 shrink-0 text-esy-green-accent" strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <p className="text-[15px] font-semibold text-white">{o.title}</p>
                    <p className="mt-0.5 text-sm text-white/65">{o.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}
/* ─────────────────────────── Explore nearby ─────────────────────────── */
const placeImages = { tannirbhavi: tannirbhaviImage, kaup: kaupImage, 'st-marys': stMarysImage, pilikula: pilikulaImage, kateel: kateelImage }

export function ExploreNearby() {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
      {places.map((p, i) => {
        const lastOdd = i === places.length - 1 && places.length % 2 === 1
        return (
          <li key={p.id} className={lastOdd ? 'col-span-2 md:col-span-1' : ''}>
            <a
              href={p.maps}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.name} on Google Maps (opens in a new tab)`}
              className="group relative isolate flex h-full min-h-[240px] flex-col justify-end overflow-hidden rounded-3xl bg-esy-dark p-5 text-white transition duration-300 hover:-translate-y-1 focus-visible:outline-offset-2"
            >
              <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm transition group-hover:bg-esy-green">
                <MapPin className="size-3.5" aria-hidden="true" />
                Maps
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </span>
              <img
                src={placeImages[p.id]}
                alt=""
                loading="lazy"
                className={`absolute inset-0 -z-10 h-full w-full object-cover transition duration-500 group-hover:scale-[1.05] ${
                  p.id === 'kaup' ? 'object-bottom' : '' /* crops the tourism logo at the top of this photo */
                }`}
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-esy-dark/90 via-esy-dark/30 to-transparent" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-esy-green-accent">{p.category}</p>
              <p className="mt-1 text-lg font-bold leading-snug text-white">{p.name}</p>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
