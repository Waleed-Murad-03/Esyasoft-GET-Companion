import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarCheck2, ClipboardCheck, MessageSquareText, ChevronRight } from 'lucide-react'
import { useProgress } from '../../context/progress'
import { quickActions } from '../../data/links'
import { onboardingTasks } from '../../data/onboardingData'
import { CheckMark, IconTile, NotConfigured, ProgressBar, ProgressRing } from '../ui/primitives'
import { dayOfMonth, monthShort, weekdayShort } from '../../lib/dates'

/* ─────────────────────────── Upcoming ─────────────────────────── */
export function UpcomingCard() {
  const { journey } = useProgress()
  return (
    <article className="card flex flex-col p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-bold">Upcoming</h2>
        <Link to="/journey" className="inline-flex items-center gap-1 text-sm font-semibold text-esy-green-dark hover:text-esy-green">
          All 30 days <ChevronRight className="size-4" />
        </Link>
      </div>
      {journey.upcoming.length === 0 ? (
        <p className="text-sm text-esy-muted">No further activities in your first 30 days. The programme continues into specialization.</p>
      ) : (
        <ol className="relative space-y-1">
          {journey.upcoming.map((d, i) => (
            <li key={d.day}>
              <Link
                to={`/journey?day=${d.day}`}
                className="group flex items-center gap-4 rounded-2xl p-2.5 -mx-2.5 transition hover:bg-esy-background"
              >
                <div
                  className={`flex size-14 shrink-0 flex-col items-center justify-center rounded-xl border ${
                    i === 0 ? 'border-esy-green-light bg-esy-green-pale' : 'border-esy-border bg-white'
                  }`}
                >
                  <span className="text-[10px] font-semibold uppercase text-esy-muted">{weekdayShort(d.date)}</span>
                  <span className="text-lg font-bold leading-none text-esy-dark tabular-nums">{dayOfMonth(d.date)}</span>
                  <span className="text-[10px] font-medium text-esy-muted">{monthShort(d.date)}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-semibold text-esy-dark group-hover:text-esy-green-dark">{d.title}</p>
                  <p className="truncate text-xs text-esy-muted">
                    Day {d.day} · {d.speakers.length ? d.speakers.join(', ') : d.category}
                  </p>
                </div>
                <ArrowRight className="size-4 shrink-0 text-esy-muted opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ol>
      )}
    </article>
  )
}

/* ─────────────────────────── Progress ─────────────────────────── */
export function ProgressOverview() {
  const { journey, tasksDone, tasksTotal, checkInsDone, checkInsTotal } = useProgress()
  const rows = [
    { icon: CalendarCheck2, label: 'Days completed', done: journey.activitiesDone, total: journey.activitiesTotal, to: '/journey' },
    { icon: ClipboardCheck, label: 'Onboarding tasks', done: tasksDone, total: tasksTotal, to: '/#getting-started' },
    { icon: MessageSquareText, label: 'Check-ins', done: checkInsDone, total: checkInsTotal, to: '/resources#check-ins' },
  ]
  return (
    <article className="card p-6">
      <h2 className="mb-5 text-lg font-bold">Your progress</h2>
      <ul className="space-y-5">
        {rows.map((r) => (
          <li key={r.label}>
            <Link to={r.to} className="group block">
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="flex items-center gap-2.5 text-sm font-medium text-esy-charcoal">
                  <r.icon className="size-4 text-esy-green" aria-hidden="true" />
                  {r.label}
                </span>
                <span className="text-sm font-semibold tabular-nums text-esy-dark">
                  {r.done}
                  <span className="font-medium text-esy-muted">/{r.total}</span>
                </span>
              </div>
              <ProgressBar value={(r.done / r.total) * 100} />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 border-t border-esy-border pt-4 text-xs text-esy-muted">Saved on this device.</p>
    </article>
  )
}

/* ─────────────────────────── Quick actions ─────────────────────────── */
function QuickActionTile({ action }) {
  const inner = (configured) => (
    <>
      <IconTile icon={action.icon} tone={configured ? 'green' : 'neutral'} />
      <div className="mt-4">
        <p className="flex items-center gap-1 text-[15px] font-semibold text-esy-dark">
          {action.label}
          {configured && action.href && <ArrowUpRight className="size-3.5 text-esy-muted" />}
        </p>
        <p className="mt-0.5 text-xs text-esy-muted">{action.description}</p>
      </div>
      {!configured && <NotConfigured className="mt-3" />}
    </>
  )
  const cls = 'card flex h-full flex-col p-4 text-left'
  if (action.to)
    return (
      <Link to={action.to} className={`${cls} card-hover`}>
        {inner(true)}
      </Link>
    )
  if (action.href)
    return (
      <a href={action.href} target="_blank" rel="noopener noreferrer" className={`${cls} card-hover`}>
        {inner(true)}
      </a>
    )
  return (
    <div className={`${cls} bg-white/70`} aria-disabled="true">
      {inner(false)}
    </div>
  )
}

export function QuickActions() {
  return (
    <section aria-labelledby="qa-title">
      <h2 id="qa-title" className="mb-4 text-lg font-bold">
        Quick actions
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {quickActions.map((a) => (
          <QuickActionTile key={a.id} action={a} />
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────── Checklist ─────────────────────────── */
export function OnboardingChecklist() {
  const { tasks, toggleTask, tasksDone, tasksTotal } = useProgress()
  const pct = Math.round((tasksDone / tasksTotal) * 100)
  return (
    <section id="getting-started" className="card overflow-hidden" aria-labelledby="gs-title">
      <div className="flex flex-col gap-5 border-b border-esy-border p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow mb-1.5">Getting started</p>
          <h2 id="gs-title" className="text-xl font-bold">
            Complete your onboarding
          </h2>
          <p className="mt-1 text-sm text-esy-text">You’ll receive a Zoho onboarding link on Day 1. Tick items off as you go.</p>
        </div>
        <div className="flex items-center gap-4">
          <ProgressRing value={pct} size={64} stroke={6}>
            <span className="text-sm font-bold tabular-nums text-esy-dark">{pct}%</span>
          </ProgressRing>
          <div className="text-sm">
            <p className="font-semibold text-esy-dark tabular-nums">
              {tasksDone} of {tasksTotal}
            </p>
            <p className="text-esy-muted">{tasksDone === tasksTotal ? 'All done — great work' : 'tasks complete'}</p>
          </div>
        </div>
      </div>
      <ul className="-mb-px grid sm:grid-cols-2">
        {onboardingTasks.map((t) => {
          const checked = !!tasks[t.id]
          return (
            <li key={t.id} className="flex items-center border-b border-esy-border sm:odd:border-r">
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => toggleTask(t.id)}
                className="flex flex-1 items-center gap-3.5 px-6 py-4 text-left transition hover:bg-esy-background/70"
              >
                <CheckMark checked={checked} />
                <span className="min-w-0">
                  <span
                    className={`block text-[15px] font-medium transition ${
                      checked ? 'text-esy-muted line-through decoration-esy-muted/50' : 'text-esy-dark'
                    }`}
                  >
                    {t.label}
                  </span>
                  <span className="block text-xs text-esy-muted">{t.detail}</span>
                </span>
              </button>
              {t.to && (
                <Link
                  to={t.to}
                  className="mr-4 shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-esy-green-dark transition hover:bg-esy-green-pale"
                >
                  Review
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
