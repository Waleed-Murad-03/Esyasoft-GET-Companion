import DayCard from './DayCard'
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

/**
 * Calendar for the whole programme: rows are real Mon–Sun weeks, so weekdays line up.
 * Blank cells pad weeks that start/end outside the programme (desktop only).
 */
export function JourneyCalendar({ days, flippedDay, onToggle, highlightDay }) {
  const weeks = []
  let current = []
  days.forEach((d, i) => {
    if (i === 0) for (let k = 0; k < mondayIndex(d.date); k++) current.push(null)
    current.push(d)
    if (mondayIndex(d.date) === 6) {
      weeks.push(current)
      current = []
    }
  })
  if (current.length) weeks.push(current)

  return (
    <div className="space-y-7">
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
                  <DayCard key={d.day} entry={d} flipped={flippedDay === d.day} onToggle={onToggle} highlight={highlightDay === d.day} />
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
