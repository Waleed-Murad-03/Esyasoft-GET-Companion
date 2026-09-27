import { MapPin } from 'lucide-react'
import DayCard from './DayCard'
import { journeyStages } from '../../data/journeyData'
import { formatShort, parseISO } from '../../lib/dates'
import { LEGEND } from './status'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const isActivity = (d) => d.type === 'session' || d.type === 'event'
/** Monday-based weekday index (0 = Mon … 6 = Sun). */
const mondayIndex = (iso) => (parseISO(iso).getDay() + 6) % 7

export function Legend() {
  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Legend">
      {LEGEND.map((it) => (
        <li key={it.key} className="flex items-center gap-2 text-xs font-medium text-esy-text">
          <span className={`size-3.5 rounded-[4px] border ${it.swatch}`} aria-hidden="true" />
          {it.label}
        </li>
      ))}
    </ul>
  )
}

/** Segmented control for the three 30-day stages. */
export function StageSelector({ days, selected, onSelect, currentDay, phase }) {
  return (
    <div role="tablist" aria-label="Journey stages" className="grid gap-3 md:grid-cols-3">
      {journeyStages.map((stage) => {
        const stageDays = days.filter((d) => d.day >= stage.from && d.day <= stage.to)
        const acts = stageDays.filter(isActivity)
        const done = acts.filter((d) => d.isDone).length
        const confirmed = acts.filter((d) => !d.contentPending).length
        const isSelected = selected === stage.id
        const isCurrent = phase === 'during' && currentDay >= stage.from && currentDay <= stage.to
        const pct = acts.length ? Math.round((done / acts.length) * 100) : 0
        return (
          <button
            key={stage.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls="stage-panel"
            onClick={() => onSelect(stage.id)}
            className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition duration-200 ${
              isSelected
                ? 'border-esy-dark bg-esy-dark text-white shadow-lift'
                : 'border-esy-border bg-white hover:-translate-y-0.5 hover:border-esy-green/40 hover:shadow-lift'
            }`}
          >
            {isSelected && <span className="grid-motif pointer-events-none absolute inset-0" aria-hidden="true" />}
            <div className="relative flex items-start justify-between gap-3">
              <div>
                <p className={`text-xs font-semibold tabular-nums ${isSelected ? 'text-white/60' : 'text-esy-muted'}`}>
                  Days {stage.from}–{stage.to}
                </p>
                <p className={`mt-1 text-lg font-extrabold uppercase tracking-wide ${isSelected ? 'text-white' : 'text-esy-dark'}`}>
                  {stage.label}
                </p>
              </div>
              {isCurrent && (
                <span className="inline-flex items-center gap-1 rounded-full bg-esy-green px-2 py-0.5 text-[11px] font-semibold text-white">
                  <MapPin className="size-3" aria-hidden="true" /> You are here
                </span>
              )}
            </div>
            <p className={`relative mt-2 text-[13px] leading-snug ${isSelected ? 'text-white/70' : 'text-esy-text'}`}>{stage.description}</p>
            <div className="relative mt-4">
              <div className={`h-1 overflow-hidden rounded-full ${isSelected ? 'bg-white/15' : 'bg-esy-green-light/70'}`}>
                <div className="h-full rounded-full bg-esy-green transition-[width] duration-700" style={{ width: `${pct}%` }} />
              </div>
              <p className={`mt-2 flex justify-between text-[11px] font-medium tabular-nums ${isSelected ? 'text-white/55' : 'text-esy-muted'}`}>
                <span>
                  {done}/{acts.length} completed
                </span>
                <span>{confirmed ? `${confirmed} confirmed sessions` : 'Details coming soon'}</span>
              </p>
            </div>
          </button>
        )
      })}
    </div>
  )
}

/**
 * Calendar for one stage: rows are real Mon–Sun weeks, so weekdays line up.
 * Blank cells pad weeks that start/end outside the stage (desktop only).
 */
export function StageCalendar({ days, stage, onSelect, highlightDay }) {
  const stageDays = days.filter((d) => d.day >= stage.from && d.day <= stage.to)
  const weeks = []
  let current = []
  stageDays.forEach((d, i) => {
    if (i === 0) for (let k = 0; k < mondayIndex(d.date); k++) current.push(null)
    current.push(d)
    if (mondayIndex(d.date) === 6) {
      weeks.push(current)
      current = []
    }
  })
  if (current.length) weeks.push(current)

  return (
    <div id="stage-panel" role="tabpanel" className="space-y-7">
      <div className="hidden grid-cols-[104px_repeat(7,minmax(0,1fr))] gap-2.5 lg:grid" aria-hidden="true">
        <span />
        {WEEKDAYS.map((w) => (
          <span key={w} className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-esy-muted">
            {w}
          </span>
        ))}
      </div>
      {weeks.map((week) => {
        const real = week.filter(Boolean)
        const first = real[0]
        const last = real[real.length - 1]
        const weekNo = Math.ceil(first.day / 7)
        const hasToday = real.some((d) => d.status === 'today')
        const acts = real.filter(isActivity)
        return (
          <section key={first.day} aria-label={`Programme week ${weekNo}`} className="lg:grid lg:grid-cols-[104px_1fr] lg:gap-2.5">
            <div className="mb-2.5 flex items-center gap-3 lg:mb-0 lg:flex-col lg:items-start lg:justify-center lg:gap-1">
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ${
                  hasToday ? 'bg-esy-green text-white' : 'bg-esy-dark text-white'
                }`}
              >
                Week {weekNo}
              </span>
              <span className="whitespace-nowrap text-xs text-esy-muted">
                {formatShort(first.date)} – {formatShort(last.date)}
              </span>
              {acts.length > 0 && (
                <span className="ml-auto text-xs font-medium tabular-nums text-esy-muted lg:ml-0">
                  {acts.filter((d) => d.isDone).length}/{acts.length} done
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
              {week.map((d, i) =>
                d ? (
                  <DayCard key={d.day} entry={d} onSelect={onSelect} highlight={highlightDay === d.day} />
                ) : (
                  <span key={`pad-${i}`} className="hidden rounded-2xl border border-dashed border-esy-border/60 lg:block" aria-hidden="true" />
                ),
              )}
            </div>
          </section>
        )
      })}
    </div>
  )
}
