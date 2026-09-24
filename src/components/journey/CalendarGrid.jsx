import DayCard from './DayCard'
import { weekThemes } from '../../data/calendarData'
import { formatShort } from '../../lib/dates'
import { STATUS_META, SPECIAL_META, LEGEND } from './status'

function chunkWeeks(days) {
  const weeks = []
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7))
  return weeks
}

export function Legend() {
  const items = [...LEGEND.map((k) => ({ key: k, ...STATUS_META[k] })), { key: 'special', ...SPECIAL_META }]
  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Legend">
      {items.map((it) => (
        <li key={it.key} className="flex items-center gap-2 text-xs font-medium text-esy-text">
          <span className={`size-3.5 rounded-[4px] border ${it.swatch}`} aria-hidden="true" />
          {it.label}
        </li>
      ))}
    </ul>
  )
}

/** The 30-day journey, grouped into weeks so it reads as a path, not a month grid. */
export default function CalendarGrid({ days, onSelect }) {
  const weeks = chunkWeeks(days)
  return (
    <div className="space-y-8">
      {weeks.map((week, wi) => {
        const theme = weekThemes[wi]?.theme
        const hasToday = week.some((d) => d.status === 'today')
        const activities = week.filter((d) => d.type === 'session' || d.type === 'event')
        const done = activities.filter((d) => d.isDone).length
        return (
          <section key={wi} aria-labelledby={`week-${wi + 1}`} className="relative">
            <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ${
                  hasToday ? 'bg-esy-green text-white' : 'bg-esy-dark text-white'
                }`}
              >
                Week {wi + 1}
              </span>
              <h3 id={`week-${wi + 1}`} className="text-[15px] font-semibold text-esy-dark">
                {theme}
              </h3>
              <span className="text-xs text-esy-muted">
                {formatShort(week[0].date)} – {formatShort(week[week.length - 1].date)}
              </span>
              {activities.length > 0 && (
                <span className="ml-auto text-xs font-medium text-esy-muted tabular-nums">
                  {done}/{activities.length} completed
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
              {week.map((d) => (
                <DayCard key={d.day} entry={d} onSelect={onSelect} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

/** Compact 30-segment strip: the whole month at a glance. */
export function JourneyStrip({ days, onSelect }) {
  return (
    <div className="flex h-9 items-stretch gap-[3px]" role="list" aria-label="30-day overview">
      {days.map((d) => {
        const cls = {
          today: 'bg-esy-green ring-2 ring-esy-green/30 ring-offset-2 ring-offset-white flex-[1.8]',
          completed: 'bg-esy-green-accent/70',
          upcoming: 'bg-esy-border',
          pending: 'bg-white border border-dashed border-esy-muted',
          weekend: 'hatch bg-esy-background border border-esy-border/70',
          holiday: 'bg-esy-background border border-dashed border-esy-charcoal/40',
        }[d.status]
        return (
          <button
            key={d.day}
            type="button"
            role="listitem"
            onClick={() => onSelect(d)}
            title={`Day ${d.day} · ${d.short}`}
            aria-label={`Day ${d.day}: ${d.short}`}
            className={`relative flex-1 rounded-[5px] transition hover:opacity-80 ${cls}`}
          >
            {d.isSpecial && d.status !== 'today' && (
              <span className="absolute inset-x-0 top-0 h-[3px] rounded-t-[5px] bg-esy-dark" aria-hidden="true" />
            )}
          </button>
        )
      })}
    </div>
  )
}
