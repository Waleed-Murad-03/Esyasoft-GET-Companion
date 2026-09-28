import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, CalendarCheck2, ClipboardCheck, ChevronRight } from 'lucide-react'
import { useProgress } from '../../context/progress'
import { useGuide } from '../../context/guide'
import { quickActions } from '../../data/links'
import { IconTile, NotConfigured, ProgressBar } from '../ui/primitives'
import { dayOfMonth, monthShort, weekdayShort } from '../../lib/dates'
import { openAssistant } from '../../lib/assistantEvents'

/* ─────────────────────────── Upcoming ─────────────────────────── */
export function UpcomingCard() {
  const { journey } = useProgress()
  return (
    <article className="card flex flex-col p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-bold">Upcoming sessions</h2>
        <Link to="/journey" className="inline-flex items-center gap-1 text-sm font-semibold text-esy-green-dark hover:text-esy-green">
          All 90 days <ChevronRight className="size-4" />
        </Link>
      </div>
      {journey.upcoming.length === 0 ? (
        <p className="text-sm text-esy-muted">No further sessions in your first 90 days.</p>
      ) : (
        <ol className="space-y-1">
          {journey.upcoming.map((d, i) => (
            <li key={d.day}>
              <Link to={`/journey?day=${d.day}`} className="group -mx-2.5 flex items-center gap-4 rounded-2xl p-2.5 transition hover:bg-esy-background">
                <div
                  className={`flex size-14 shrink-0 flex-col items-center justify-center rounded-xl border ${
                    i === 0 ? 'border-esy-green-light bg-esy-green-pale' : 'border-esy-border bg-white'
                  }`}
                >
                  <span className="text-[10px] font-semibold uppercase text-esy-muted">{weekdayShort(d.date)}</span>
                  <span className="text-lg font-bold leading-none tabular-nums text-esy-dark">{dayOfMonth(d.date)}</span>
                  <span className="text-[10px] font-medium text-esy-muted">{monthShort(d.date)}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className={`truncate text-[15px] font-semibold group-hover:text-esy-green-dark ${d.contentPending ? 'italic text-esy-muted' : 'text-esy-dark'}`}>
                    {d.contentPending ? 'Details coming soon' : d.fullTitle}
                  </p>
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
  const { journey, tasksDone, tasksTotal } = useProgress()
  const rows = [
    { icon: CalendarCheck2, label: 'Programme days', done: journey.activitiesDone, total: journey.activitiesTotal, to: '/journey' },
    { icon: ClipboardCheck, label: 'Zoho details', done: tasksDone, total: tasksTotal, to: '/onboarding#zoho' },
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
  const configured = Boolean(action.to || action.href || action.action)
  const inner = (
    <>
      <IconTile icon={action.icon} tone={configured ? 'green' : 'neutral'} />
      <div className="mt-4">
        <p className="flex items-center gap-1 text-[15px] font-semibold text-esy-dark">
          {action.label}
          {action.href && <ArrowUpRight className="size-3.5 text-esy-muted" />}
        </p>
        <p className="mt-0.5 text-xs text-esy-muted">{action.description}</p>
      </div>
      {!configured && <NotConfigured className="mt-3" />}
    </>
  )
  const cls = 'card flex h-full flex-col p-4 text-left'
  if (action.action === 'open-chat')
    return (
      <button type="button" onClick={openAssistant} className={`${cls} card-hover`}>
        {inner}
      </button>
    )
  if (action.to)
    return (
      <Link to={action.to} className={`${cls} card-hover`}>
        {inner}
      </Link>
    )
  if (action.href)
    return (
      <a href={action.href} target="_blank" rel="noopener noreferrer" className={`${cls} card-hover`}>
        {inner}
      </a>
    )
  return (
    <div className={`${cls} bg-white/70`} aria-disabled="true">
      {inner}
    </div>
  )
}

export function QuickActions() {
  const { hasPage } = useGuide()
  const actions = quickActions.filter((a) => !a.to || hasPage(a.to))
  return (
    <section aria-labelledby="qa-title">
      <h2 id="qa-title" className="mb-4 text-lg font-bold">
        Quick actions
      </h2>
      <div className={`grid grid-cols-2 gap-3 sm:grid-cols-3 ${actions.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-6'}`}>
        {actions.map((a) => (
          <QuickActionTile key={a.id} action={a} />
        ))}
      </div>
    </section>
  )
}
