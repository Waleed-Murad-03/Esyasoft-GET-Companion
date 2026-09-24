import { Link } from 'react-router-dom'
import { ArrowRight, CalendarRange, Mic2, Coffee, PartyPopper, Sparkles, Flag, Clock } from 'lucide-react'
import { useProgress } from '../../context/progress'
import { ProgressBar, ProgressRing } from '../ui/primitives'
import { formatLong, formatMedium } from '../../lib/dates'
import { gccImage } from '../../data/accommodationData'
import { dailySchedule } from '../../data/guidelinesData'

function Speakers({ names, light = false }) {
  if (!names?.length) return null
  return (
    <p className={`flex items-start gap-2 text-sm ${light ? 'text-white/80' : 'text-esy-text'}`}>
      <Mic2 className={`mt-0.5 size-4 shrink-0 ${light ? 'text-white/70' : 'text-esy-green'}`} aria-hidden="true" />
      <span>{names.join(', ').replace(/, ([^,]*)$/, ' and $1')}</span>
    </p>
  )
}

function TodayCard() {
  const { journey } = useProgress()
  const t = journey.todayEntry
  const isOff = t && (t.type === 'weekend' || t.type === 'holiday')
  const OffIcon = t?.type === 'holiday' ? PartyPopper : Coffee

  return (
    <article className="relative flex flex-1 flex-col overflow-hidden rounded-3xl bg-esy-green p-6 text-white shadow-glow">
      <div className="grid-motif pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 size-48 rounded-full border border-white/15" />
      <div className="pointer-events-none absolute -bottom-8 -right-8 size-28 rounded-full border border-white/15" />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em]">
          <span className="size-2 animate-pulse-ring rounded-full bg-white" />
          Today
        </span>
        {t && <span className="text-xs font-medium text-white/80">{formatMedium(t.date)}</span>}
      </div>

      <div className="relative mt-5 flex-1">
        {journey.phase === 'before' && (
          <>
            <h2 className="text-2xl font-bold leading-tight text-white">Your journey begins soon</h2>
            <p className="mt-2 text-sm text-white/85">Day 1 is {formatLong(journey.days[0].date)}.</p>
          </>
        )}
        {journey.phase === 'after' && (
          <>
            <h2 className="text-2xl font-bold leading-tight text-white">First 30 days complete</h2>
            <p className="mt-2 text-sm text-white/85">Your Graduate Programme continues into specialization.</p>
          </>
        )}
        {journey.phase === 'during' && t && (
          <>
            {isOff ? (
              <div className="flex items-start gap-3">
                <OffIcon className="mt-1 size-6 shrink-0 text-white/85" aria-hidden="true" />
                <div>
                  <h2 className="text-2xl font-bold leading-tight text-white">{t.title}</h2>
                  <p className="mt-2 text-sm text-white/85">No sessions scheduled — rest and recharge.</p>
                </div>
              </div>
            ) : (
              <>
                <p className="mb-2 text-xs font-medium text-white/75">{t.category}</p>
                <h2 className="text-2xl font-bold leading-tight text-white sm:text-[26px]">{t.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/80">{t.description}</p>
                <div className="mt-4 space-y-2">
                  <Speakers names={t.speakers} light />
                  <p className="flex items-center gap-2 text-sm text-white/80">
                    <Clock className="size-4 text-white/70" aria-hidden="true" />
                    Starts {dailySchedule.start}
                  </p>
                </div>
              </>
            )}
          </>
        )}
      </div>

      {t && (
        <Link
          to={`/journey?day=${t.day}`}
          className="relative mt-6 inline-flex items-center gap-1.5 self-start rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-esy-green-dark transition hover:bg-esy-green-pale"
        >
          View today <ArrowRight className="size-4" />
        </Link>
      )}
    </article>
  )
}

function NextCard() {
  const { journey } = useProgress()
  const n = journey.nextEntry
  return (
    <article className="card flex items-center gap-4 p-5">
      <div className="flex size-12 shrink-0 flex-col items-center justify-center rounded-xl border border-esy-border bg-esy-background">
        {n ? (
          <>
            <span className="text-[10px] font-semibold uppercase text-esy-muted">Day</span>
            <span className="text-base font-bold leading-none text-esy-dark tabular-nums">{n.day}</span>
          </>
        ) : (
          <Flag className="size-5 text-esy-green" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-esy-green">Next</p>
        {n ? (
          <>
            <p className="truncate text-[15px] font-semibold text-esy-dark">{n.title}</p>
            <p className="text-xs text-esy-muted">{formatMedium(n.date)}{n.speakers.length ? ` · ${n.speakers.length} speaker${n.speakers.length > 1 ? 's' : ''}` : ''}</p>
          </>
        ) : (
          <p className="text-[15px] font-semibold text-esy-dark">Specialization phase</p>
        )}
      </div>
      {n && (
        <Link
          to={`/journey?day=${n.day}`}
          className="flex size-9 items-center justify-center rounded-xl border border-esy-border text-esy-charcoal transition hover:border-esy-green/40 hover:text-esy-green"
          aria-label={`View ${n.title}`}
        >
          <ArrowRight className="size-4" />
        </Link>
      )}
    </article>
  )
}

export default function HeroDashboard() {
  const { journey } = useProgress()
  const dayText =
    journey.phase === 'before' ? 'Starting soon' : journey.phase === 'after' ? 'Day 30 of 30' : `Day ${journey.currentDay} of 30`

  return (
    <section className="container-page pt-6 sm:pt-8" aria-labelledby="hero-title">
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        {/* Welcome panel */}
        <div className="relative isolate overflow-hidden rounded-3xl bg-esy-dark p-6 text-white sm:p-10">
          <img
            src={gccImage}
            alt=""
            className="absolute inset-y-0 right-0 -z-10 h-full w-full object-cover object-[70%_center] opacity-45 sm:w-3/4"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-esy-dark via-esy-dark/90 to-esy-dark/30" />
          <div className="grid-motif absolute inset-0 -z-10 opacity-60" />

          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur">
            <Sparkles className="size-3.5 text-esy-green-accent" aria-hidden="true" />
            Graduate Engineer Trainee Programme
          </p>
          <h1 id="hero-title" className="mt-5 max-w-xl text-[32px] font-extrabold leading-[1.1] text-white sm:text-5xl">
            Welcome to your <span className="text-esy-green-accent">GET Journey</span>
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/75 sm:text-lg">
            “Everything you need for your first 30 days at Esyasoft.”
          </p>

          <div className="mt-8 flex max-w-lg items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm sm:gap-6 sm:p-5">
            <ProgressRing value={journey.percent} size={92} stroke={8} dark>
              <span className="text-xl font-bold tabular-nums text-white">{journey.percent}%</span>
            </ProgressRing>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-esy-green-accent">{dayText}</p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-white sm:text-3xl">
                {journey.percent}% <span className="text-base font-semibold text-white/60">complete</span>
              </p>
              <ProgressBar value={journey.percent} dark className="mt-3" />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={journey.todayEntry ? `/journey?day=${journey.todayEntry.day}` : '/journey'} className="btn-primary">
              View Today <ArrowRight className="size-4" />
            </Link>
            <Link to="/journey" className="btn-ghost-light">
              <CalendarRange className="size-4" /> View 30-Day Journey
            </Link>
          </div>
        </div>

        {/* Today / Next */}
        <div className="flex flex-col gap-5">
          <TodayCard />
          <NextCard />
        </div>
      </div>
    </section>
  )
}
