import { Link } from 'react-router-dom'
import {
  Coffee, PartyPopper, Sparkles, Flag, Clock, Tag, CircleDot, Clock3, ChevronRight,
} from 'lucide-react'
import { useProgress } from '../../context/progress'
import { ProgressBar, ProgressRing } from '../ui/primitives'
import { dayOfMonth, formatLong, monthShort, weekdayShort } from '../../lib/dates'
import { gccImage } from '../../data/accommodationData'
import { dailySchedule } from '../../data/guidelinesData'
import { PROGRAM_TOTAL_DAYS, stageForDay } from '../../data/journeyData'

const initials = (name) =>
  name
    .replace(/ and Team$/i, '')
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

function Meta({ icon: Icon, label, children }) {
  return (
    <div className="min-w-0">
      <dt className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-esy-muted">
        <Icon className="size-3.5 text-esy-green" aria-hidden="true" />
        {label}
      </dt>
      <dd className="mt-1 text-sm font-semibold leading-snug text-esy-dark">{children}</dd>
    </div>
  )
}

/** The next two programme days, listed under today's content. */
function NextUp() {
  const { journey } = useProgress()
  if (journey.upcoming.length === 0)
    return (
      <div className="flex items-center gap-3 border-t border-esy-border bg-esy-background/60 px-6 py-4 text-sm text-esy-text">
        <Flag className="size-4 text-esy-green" aria-hidden="true" /> Your Graduate Programme continues beyond the first 90 days.
      </div>
    )
  return (
    <div className="border-t border-esy-border bg-esy-background/60 px-6 py-4">
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-esy-green">Next up</p>
        <Link to="/journey" className="inline-flex items-center gap-0.5 text-xs font-semibold text-esy-green-dark hover:text-esy-green">
          All 90 days <ChevronRight className="size-3.5" />
        </Link>
      </div>
      <ol className="space-y-1">
        {journey.upcoming.map((d) => (
          <li key={d.day}>
            <Link to={`/journey?day=${d.day}`} className="group -mx-2 flex items-center gap-3 rounded-xl p-2 transition hover:bg-esy-green-pale">
              <span className="flex size-11 shrink-0 flex-col items-center justify-center rounded-lg border border-esy-border bg-white">
                <span className="text-[9px] font-semibold uppercase leading-none text-esy-muted">{weekdayShort(d.date)}</span>
                <span className="mt-0.5 text-base font-bold leading-none tabular-nums text-esy-dark">{dayOfMonth(d.date)}</span>
                <span className="mt-0.5 text-[9px] font-medium leading-none text-esy-muted">{monthShort(d.date)}</span>
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block truncate text-sm font-semibold ${d.contentPending ? 'italic text-esy-muted' : 'text-esy-dark'}`}>
                  {d.contentPending ? 'Details coming soon' : d.fullTitle}
                </span>
                <span className="block truncate text-xs text-esy-muted">
                  {d.speakers.length ? d.speakers.join(', ') : d.category}
                </span>
              </span>
              <ChevronRight className="size-4 shrink-0 text-esy-muted transition group-hover:translate-x-0.5 group-hover:text-esy-green" />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** "Today at Esyasoft" — today's programme content, shown in full without any click. */
function TodayPanel() {
  const { journey } = useProgress()
  const t = journey.todayEntry
  const isOff = t && (t.type === 'weekend' || t.type === 'holiday')
  const OffIcon = t?.type === 'holiday' ? PartyPopper : Coffee

  let body
  if (journey.phase === 'before') {
    body = (
      <div className="px-6 py-6">
        <h2 className="text-2xl font-bold">Your journey begins soon</h2>
        <p className="mt-2 text-sm text-esy-text">Your programme starts on {formatLong(journey.days[0].date)}. Start with your onboarding guide.</p>
      </div>
    )
  } else if (journey.phase === 'after') {
    body = (
      <div className="px-6 py-6">
        <h2 className="text-2xl font-bold">First 90 days complete</h2>
        <p className="mt-2 text-sm text-esy-text">Congratulations — your Graduate Programme continues from here.</p>
      </div>
    )
  } else if (isOff) {
    body = (
      <div className="flex items-start gap-4 px-6 py-6">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-esy-background text-esy-charcoal">
          <OffIcon className="size-6" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-2xl font-bold">{t.fullTitle}</h2>
          <p className="mt-1.5 text-[15px] text-esy-text">
            {t.type === 'holiday' ? t.description : 'No sessions are scheduled today — rest and recharge.'}
          </p>
        </div>
      </div>
    )
  } else if (t.contentPending) {
    body = (
      <div className="px-6 py-6">
        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-dotted border-esy-green/60 bg-esy-green-pale text-esy-green">
            <Clock3 className="size-6" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-xl font-bold">Programme details for this day will be updated soon.</h2>
            <p className="mt-1.5 text-sm text-esy-text">Sessions start at {dailySchedule.start}. The Training Team will share today’s agenda.</p>
          </div>
        </div>
      </div>
    )
  } else {
    body = (
      <div className="space-y-5 px-6 py-6">
        <h2 className="text-2xl font-bold leading-tight sm:text-[28px]">{t.fullTitle}</h2>
        <dl className="grid grid-cols-[1.7fr_1fr_1fr] gap-4 rounded-2xl border border-esy-border bg-esy-background/60 p-4">
          <Meta icon={Tag} label="Category">{t.category}</Meta>
          <Meta icon={CircleDot} label="Status">{t.isDone ? 'Completed' : 'Today'}</Meta>
          <Meta icon={Clock} label="Starts">{dailySchedule.start}</Meta>
        </dl>
        {t.speakers.length > 0 && (
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-esy-muted">
              {t.speakers.length > 1 ? 'Speakers' : 'Speaker'}
            </p>
            <ul className="flex flex-wrap gap-2">
              {t.speakers.map((s) => (
                <li key={s} className="flex items-center gap-2 rounded-full border border-esy-border bg-white py-1 pl-1 pr-3">
                  <span className="flex size-7 items-center justify-center rounded-full bg-esy-green-pale text-[11px] font-bold text-esy-green-dark">
                    {initials(s)}
                  </span>
                  <span className="text-sm font-medium text-esy-charcoal">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="text-[15px] leading-relaxed text-esy-text">{t.description}</p>
      </div>
    )
  }

  return (
    <article className="card flex flex-col overflow-hidden" aria-labelledby="today-label">
      <div className="relative flex items-center justify-between gap-3 overflow-hidden bg-esy-green px-6 py-4 text-white">
        <div className="grid-motif pointer-events-none absolute inset-0 opacity-70" />
        <p id="today-label" className="relative inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em]">
          <span className="size-2 animate-pulse-ring rounded-full bg-white" />
          Today at Esyasoft
        </p>
        {t && (
          <p className="relative text-right text-xs font-bold text-white">{formatLong(t.date).replace(/ \d{4}$/, '')}</p>
        )}
      </div>
      <div className="flex-1">{body}</div>
      <NextUp />
    </article>
  )
}

export default function HeroDashboard() {
  const { journey } = useProgress()
  const stage = stageForDay(Math.max(journey.currentDay, 1))
  const dayText =
    journey.phase === 'before' ? 'Starting soon' : journey.phase === 'after' ? `Day ${PROGRAM_TOTAL_DAYS} of ${PROGRAM_TOTAL_DAYS}` : `Day ${journey.currentDay} of ${PROGRAM_TOTAL_DAYS}`

  return (
    <section className="container-page pt-6 sm:pt-8" aria-labelledby="hero-title">
      <div className="grid gap-5 lg:grid-cols-[1fr_1.15fr]">
        {/* Welcome panel */}
        <div className="relative isolate flex flex-col overflow-hidden rounded-3xl bg-esy-dark p-6 text-white sm:p-9">
          <img src={gccImage} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-[65%_center] opacity-40" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-esy-dark via-esy-dark/90 to-esy-dark/40" />
          <div className="grid-motif absolute inset-0 -z-10 opacity-60" />

          <p className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur">
            <Sparkles className="size-3.5 text-esy-green-accent" aria-hidden="true" />
            Graduate Engineer Trainee Programme
          </p>
          <h1 id="hero-title" className="mt-5 text-[32px] font-extrabold leading-[1.1] text-white sm:text-[44px]">
            Welcome to your <span className="text-esy-green-accent">GET Journey</span>
          </h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-white/75">
            “Everything you need for your first 90 days at Esyasoft.”
          </p>

          <div className="mt-7 flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm">
            <ProgressRing value={journey.percent} size={84} stroke={7} dark>
              <span className="text-lg font-bold tabular-nums text-white">{journey.percent}%</span>
            </ProgressRing>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-esy-green-accent">{dayText}</p>
              <p className="mt-1 text-xl font-bold text-white">
                {stage.label} <span className="text-sm font-medium text-white/55">· Days {stage.from}–{stage.to}</span>
              </p>
              <ProgressBar value={journey.percent} dark className="mt-3" />
            </div>
          </div>
        </div>

        <TodayPanel />
      </div>
    </section>
  )
}
