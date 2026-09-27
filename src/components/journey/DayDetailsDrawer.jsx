import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  X, ChevronLeft, ChevronRight, CalendarDays, Tag, Mic2, ListChecks, ArrowUpRight, Check, Info, Sparkles, RotateCcw,
} from 'lucide-react'
import { formatLong } from '../../lib/dates'
import { stageForDay, PROGRAM_TOTAL_DAYS } from '../../data/journeyData'

const CATEGORY_STYLES = {
  'Leadership Orientation': 'bg-esy-dark text-white',
  'HR & Culture Orientation': 'bg-esy-dark text-white',
  'Domain Foundation': 'bg-esy-green-light text-esy-green-dark',
  'Business Capability Development': 'bg-[#EEF0EA] text-esy-charcoal',
  'To be confirmed': 'bg-white text-esy-muted border border-dashed border-esy-green/50',
  'Weekend / Off': 'bg-white text-esy-muted border border-esy-border',
  Holiday: 'bg-white text-esy-muted border border-esy-border',
}
import { STATUS_META, SPECIAL_META } from './status'
import { useProgress } from '../../context/progress'

function initials(name) {
  return name
    .replace(/ and Team$/i, '')
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function StatusBadge({ status }) {
  const meta = STATUS_META[status]
  const Icon = meta.icon
  const tone =
    status === 'today'
      ? 'bg-esy-green text-white border-esy-green'
      : status === 'completed'
        ? 'bg-esy-green-pale text-esy-green-dark border-esy-green-light'
        : 'bg-white text-esy-charcoal border-esy-border'
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${tone}`}>
      <Icon className="size-3.5" aria-hidden="true" />
      {meta.label}
    </span>
  )
}

function Row({ icon: Icon, label, children }) {
  return (
    <div className="grid grid-cols-[20px_1fr] gap-x-3 gap-y-1">
      <Icon className="mt-0.5 size-[18px] text-esy-muted" strokeWidth={1.75} aria-hidden="true" />
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-esy-muted">{label}</p>
        <div className="mt-1.5 text-[15px] text-esy-charcoal">{children}</div>
      </div>
    </div>
  )
}

export default function DayDetailsDrawer({ entry, onClose, onPrev, onNext, hasPrev, hasNext }) {
  const { toggleDayComplete } = useProgress()
  const closeRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && hasNext) onNext()
      if (e.key === 'ArrowLeft' && hasPrev) onPrev()
      if (e.key === 'Tab' && panelRef.current) {
        // keep focus inside the drawer
        const f = panelRef.current.querySelectorAll('button, a[href], textarea, input')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onNext, onPrev, hasNext, hasPrev])

  const isActivity = entry.type === 'session' || entry.type === 'event'
  const catStyle = CATEGORY_STYLES[entry.category] || 'bg-esy-background text-esy-charcoal'

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <div className="absolute inset-0 animate-fade-in bg-esy-dark/40 backdrop-blur-[2px]" onClick={onClose} />
      <aside
        ref={panelRef}
        className="absolute inset-y-0 right-0 flex w-full animate-slide-in flex-col bg-white shadow-2xl sm:max-w-[480px] sm:rounded-l-3xl"
      >
        {/* Header */}
        <div
          className={`relative overflow-hidden px-6 pb-6 pt-5 sm:rounded-tl-3xl ${
            entry.status === 'today' ? 'bg-esy-green text-white' : 'bg-esy-dark text-white'
          }`}
        >
          <div className="grid-motif pointer-events-none absolute inset-0" />
          <div className="relative flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">
              Day {entry.day} of {PROGRAM_TOTAL_DAYS} · {stageForDay(entry.day).label}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onPrev}
                disabled={!hasPrev}
                className="flex size-9 items-center justify-center rounded-xl text-white/80 transition hover:bg-white/10 disabled:opacity-30"
                aria-label="Previous day"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                disabled={!hasNext}
                className="flex size-9 items-center justify-center rounded-xl text-white/80 transition hover:bg-white/10 disabled:opacity-30"
                aria-label="Next day"
              >
                <ChevronRight className="size-5" />
              </button>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="ml-1 flex size-9 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20"
                aria-label="Close details"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>
          <h2 id="drawer-title" className="relative mt-6 text-2xl font-bold leading-tight text-white">
            {entry.fullTitle}
          </h2>
          <div className="relative mt-4 flex flex-wrap items-center gap-2">
            <StatusBadge status={entry.status} />
            {entry.isSpecial && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white">
                <Sparkles className="size-3.5" aria-hidden="true" />
                {SPECIAL_META.label}
              </span>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6" key={entry.day}>
          <Row icon={CalendarDays} label="Date">
            {formatLong(entry.date)}
          </Row>
          <Row icon={Tag} label="Category">
            <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${catStyle}`}>{entry.category}</span>
          </Row>

          <div className="rounded-2xl border border-esy-border bg-esy-background/60 p-4">
            <p className="text-[15px] leading-relaxed text-esy-text">{entry.description}</p>
            {entry.contentPending && (
              <p className="mt-3 flex items-start gap-2 text-xs text-esy-muted">
                <Info className="mt-px size-3.5 shrink-0" aria-hidden="true" />
                Details coming soon — this day will be updated once the programme agenda is confirmed.
              </p>
            )}
          </div>

          {isActivity && !entry.contentPending && (
            <Row icon={Mic2} label={entry.speakers.length > 1 ? 'Speakers' : 'Speaker'}>
              {entry.speakers.length ? (
                <ul className="flex flex-wrap gap-2">
                  {entry.speakers.map((s) => (
                    <li key={s} className="flex items-center gap-2 rounded-full border border-esy-border bg-white py-1 pl-1 pr-3">
                      <span className="flex size-7 items-center justify-center rounded-full bg-esy-green-pale text-[11px] font-bold text-esy-green-dark">
                        {initials(s)}
                      </span>
                      <span className="text-sm font-medium text-esy-charcoal">{s}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="text-sm text-esy-muted">To be shared by the Training Team</span>
              )}
            </Row>
          )}

          {entry.prep.length > 0 && (
            <Row icon={ListChecks} label="Preparation & resources">
              <ul className="space-y-2">
                {entry.prep.map((p) =>
                  typeof p === 'string' ? (
                    <li key={p} className="flex gap-2 text-sm leading-relaxed text-esy-text">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-esy-green" aria-hidden="true" />
                      {p}
                    </li>
                  ) : (
                    <li key={p.label}>
                      <Link
                        to={p.to}
                        onClick={onClose}
                        className="group inline-flex items-center gap-1.5 text-sm font-semibold text-esy-green-dark hover:text-esy-green"
                      >
                        {p.label}
                        <ArrowUpRight className="size-3.5 transition group-hover:-translate-y-px group-hover:translate-x-px" />
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </Row>
          )}
        </div>

        {/* Footer */}
        {isActivity && (
          <div className="border-t border-esy-border bg-white px-6 py-4">
            {entry.isDone ? (
              <button type="button" onClick={() => toggleDayComplete(entry)} className="btn-secondary w-full">
                <RotateCcw className="size-4" /> Completed — undo
              </button>
            ) : (
              <button type="button" onClick={() => toggleDayComplete(entry)} className="btn-primary w-full">
                <Check className="size-4" strokeWidth={2.5} /> Mark complete
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  )
}
