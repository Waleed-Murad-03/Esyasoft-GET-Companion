import { useEffect, useState } from 'react'
import { Check, Sparkles, PartyPopper, Clock3, Mic2 } from 'lucide-react'
import { dayOfMonth, monthShort, weekdayShort } from '../../lib/dates'

/**
 * A calendar tile that flips over on click.
 * Front: day number, date, short title; status is expressed visually (colour, icon, pattern).
 * Back: full title, description and speakers. The back is only mounted while flipped (or turning back),
 * so it only makes its own row taller.
 */
export default function DayCard({ entry, flipped = false, onToggle, highlight = false }) {
  const { status, isDone, isSpecial, contentPending } = entry
  const isToday = status === 'today'
  const isOff = status === 'weekend' || status === 'holiday'
  const pendingUpcoming = contentPending && !isToday && !isDone
  const isActivity = entry.type === 'session' || entry.type === 'event'

  const [showBack, setShowBack] = useState(flipped)
  useEffect(() => {
    if (flipped) setShowBack(true)
  }, [flipped])

  const face = 'col-start-1 row-start-1 flex min-h-[112px] flex-col overflow-hidden rounded-2xl border p-3.5 backface-hidden'
  const tone = isToday
    ? 'border-esy-green bg-esy-green text-white shadow-glow group-hover:bg-esy-green-hover'
    : pendingUpcoming
      ? 'border-dotted border-esy-green/50 bg-white group-hover:border-esy-green group-hover:shadow-lift'
      : {
          completed: 'border-esy-green-light bg-esy-green-pale group-hover:border-esy-green/50 group-hover:shadow-lift',
          upcoming: 'border-esy-border bg-white group-hover:border-esy-green/40 group-hover:shadow-lift',
          unmarked: 'border-dashed border-esy-muted/60 bg-white group-hover:border-esy-green/40 group-hover:shadow-lift',
          weekend: 'hatch border-esy-border/80 bg-esy-background group-hover:border-esy-border',
          holiday: 'border-dashed border-esy-charcoal/30 bg-esy-background group-hover:border-esy-charcoal/50',
        }[status]
  const dateLabel = `${weekdayShort(entry.date)} ${dayOfMonth(entry.date)} ${monthShort(entry.date)}`

  return (
    <button
      type="button"
      data-day={entry.day}
      onClick={() => onToggle(entry)}
      aria-pressed={flipped}
      aria-label={
        flipped
          ? undefined
          : `Day ${entry.day}, ${dateLabel}: ${entry.title}. ${contentPending ? 'Details pending. ' : ''}${status}. Show details`
      }
      className={`group h-full w-full rounded-2xl text-left perspective-[1200px] focus-visible:outline-offset-2 ${highlight ? 'ring-4 ring-esy-green/25' : ''}`}
    >
      <div
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget && !flipped) setShowBack(false)
        }}
        className={`grid h-full transition-transform duration-500 transform-3d ${flipped ? 'rotate-y-180' : ''}`}
      >
        {/* Front */}
        <div className={`${face} relative justify-between transition duration-200 ${tone}`} aria-hidden={flipped || undefined}>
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
                  isToday ? 'text-white' : isOff || pendingUpcoming ? 'text-esy-muted' : 'text-esy-dark'
                }`}
              >
                {String(entry.day).padStart(2, '0')}
              </span>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <span className={`whitespace-nowrap text-[11px] font-medium leading-tight ${isToday ? 'text-white/85' : 'text-esy-muted'}`}>
                {dateLabel}
              </span>
              {isDone && (
                <span
                  className={`flex size-5 items-center justify-center rounded-full ${isToday ? 'bg-white text-esy-green' : 'bg-esy-green text-white'}`}
                  title="Completed"
                >
                  <Check className="size-3" strokeWidth={3} />
                </span>
              )}
              {isSpecial && !isDone && (
                <Sparkles className={`size-4 ${isToday ? 'text-white' : 'text-esy-charcoal'}`} aria-label="Special event" />
              )}
              {status === 'holiday' && <PartyPopper className="size-4 text-esy-charcoal/70" aria-label="Holiday" />}
              {pendingUpcoming && <Clock3 className="size-4 text-esy-green/70" aria-label="Details pending" />}
            </div>
          </div>

          <p
            className={`mt-3 line-clamp-2 text-[13px] font-semibold leading-snug ${
              isToday ? 'text-white' : isOff ? 'text-esy-muted' : contentPending ? 'font-medium italic text-esy-muted' : 'text-esy-charcoal'
            }`}
          >
            {entry.title}
          </p>
        </div>

        {/* Back */}
        {showBack && (
          <div
            className={`${face} relative rotate-y-180 border-esy-dark bg-esy-dark text-white`}
            aria-hidden={!flipped || undefined}
          >
            <div className="grid-motif pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <p className="text-xs leading-relaxed text-white/85">{entry.description}</p>
              {isActivity && entry.speakers.length > 0 && (
                <div className="mt-2.5 flex items-start gap-1.5 border-t border-white/10 pt-2.5 text-xs text-white">
                  <Mic2 className="mt-px size-3.5 shrink-0 text-esy-green-accent" aria-label={entry.speakers.length > 1 ? 'Speakers' : 'Speaker'} />
                  <span className="font-medium leading-snug">{entry.speakers.join(', ')}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </button>
  )
}
