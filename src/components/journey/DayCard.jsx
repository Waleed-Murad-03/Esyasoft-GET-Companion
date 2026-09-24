import { Check, Sparkles, PartyPopper } from 'lucide-react'
import { dayOfMonth, monthShort, weekdayShort } from '../../lib/dates'

/**
 * A single calendar tile. Shows ONLY: day number, date, short title.
 * Status is expressed visually (colour, icon, pattern).
 */
export default function DayCard({ entry, onSelect }) {
  const { status, isDone, isSpecial } = entry
  const isToday = status === 'today'
  const isOff = status === 'weekend' || status === 'holiday'

  const base =
    'group relative flex min-h-[118px] w-full flex-col justify-between overflow-hidden rounded-2xl border p-3.5 text-left transition duration-200 focus-visible:outline-offset-2'
  const tone = {
    today: 'border-esy-green bg-esy-green text-white shadow-glow hover:bg-esy-green-hover',
    completed: 'border-esy-green-light bg-esy-green-pale hover:border-esy-green/50 hover:shadow-lift',
    upcoming: 'border-esy-border bg-white hover:-translate-y-0.5 hover:border-esy-green/40 hover:shadow-lift',
    pending: 'border-dashed border-esy-muted/60 bg-white hover:border-esy-green/40 hover:shadow-lift',
    weekend: 'hatch border-esy-border/80 bg-esy-background hover:border-esy-border',
    holiday: 'border-dashed border-esy-charcoal/30 bg-esy-background hover:border-esy-charcoal/50',
  }[status]

  return (
    <button
      type="button"
      onClick={() => onSelect(entry)}
      className={`${base} ${tone}`}
      aria-label={`Day ${entry.day}, ${weekdayShort(entry.date)} ${dayOfMonth(entry.date)} ${monthShort(entry.date)}: ${entry.title}. ${status}`}
    >
      {isSpecial && !isToday && <span className="absolute inset-x-0 top-0 h-[3px] bg-esy-dark" aria-hidden="true" />}

      <div className="flex items-start justify-between gap-2">
        <div>
          <span
            className={`block text-[10px] font-semibold uppercase tracking-[0.14em] ${
              isToday ? 'text-white/75' : isOff ? 'text-esy-muted/80' : 'text-esy-muted'
            }`}
          >
            {isToday ? 'Today' : 'Day'}
          </span>
          <span
            className={`block text-2xl font-bold leading-none tabular-nums ${
              isToday ? 'text-white' : isOff ? 'text-esy-muted' : 'text-esy-dark'
            }`}
          >
            {String(entry.day).padStart(2, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span
            className={`whitespace-nowrap text-[11px] font-medium leading-tight ${
              isToday ? 'text-white/85' : 'text-esy-muted'
            }`}
          >
            {weekdayShort(entry.date)} {dayOfMonth(entry.date)} {monthShort(entry.date)}
          </span>
          {isDone && !isToday && (
            <span className="flex size-5 items-center justify-center rounded-full bg-esy-green text-white" title="Completed">
              <Check className="size-3" strokeWidth={3} />
            </span>
          )}
          {isDone && isToday && (
            <span className="flex size-5 items-center justify-center rounded-full bg-white text-esy-green" title="Completed">
              <Check className="size-3" strokeWidth={3} />
            </span>
          )}
          {isSpecial && !isDone && (
            <Sparkles className={`size-4 ${isToday ? 'text-white' : 'text-esy-charcoal'}`} aria-label="Special event" />
          )}
          {status === 'holiday' && <PartyPopper className="size-4 text-esy-charcoal/70" aria-label="Holiday" />}
        </div>
      </div>

      <p
        className={`mt-3 line-clamp-2 text-[13px] font-semibold leading-snug ${
          isToday ? 'text-white' : isOff ? 'text-esy-muted' : 'text-esy-charcoal'
        }`}
      >
        {entry.short}
      </p>

      {isToday && (
        <span className="pointer-events-none absolute -bottom-6 -right-6 size-20 rounded-full border border-white/20" aria-hidden="true" />
      )}
    </button>
  )
}
