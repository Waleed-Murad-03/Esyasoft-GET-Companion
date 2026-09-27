import { useState } from 'react'
import { Check, RotateCcw, NotebookPen } from 'lucide-react'
import { checkIns } from '../../data/onboardingData'
import { useProgress } from '../../context/progress'

function CheckInCard({ def }) {
  const { journey, checkIns: state, updateCheckIn } = useProgress()
  const s = state[def.id] || {}
  const [editing, setEditing] = useState(false)
  const due = journey.phase === 'after' || journey.currentDay >= def.dueDay
  const statusLabel = s.done ? 'Completed' : due ? 'Due now' : `Opens Day ${def.dueDay}`

  return (
    <article className={`card flex flex-col p-5 ${s.done ? 'border-esy-green-light' : ''}`}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-esy-muted">Day {def.dueDay}</span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
            s.done
              ? 'bg-esy-green text-white'
              : due
                ? 'bg-esy-green-pale text-esy-green-dark ring-1 ring-esy-green-light'
                : 'bg-esy-background text-esy-muted'
          }`}
        >
          {statusLabel}
        </span>
      </div>
      <h3 className="mt-3 text-base font-bold">{def.title}</h3>
      <ul className="mt-3 flex-1 space-y-2">
        {def.prompts.map((p) => (
          <li key={p} className="flex gap-2 text-sm leading-relaxed text-esy-text">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-esy-green" aria-hidden="true" />
            {p}
          </li>
        ))}
      </ul>

      {(editing || s.notes) && (
        <div className="mt-4">
          <label htmlFor={`notes-${def.id}`} className="mb-1.5 block text-xs font-semibold text-esy-charcoal">
            Private notes
          </label>
          <textarea
            id={`notes-${def.id}`}
            rows={3}
            value={s.notes || ''}
            onChange={(e) => updateCheckIn(def.id, { notes: e.target.value })}
            placeholder="Your reflections — saved on this device only."
            className="w-full resize-none rounded-xl border border-esy-border bg-esy-background/60 px-3 py-2 text-sm text-esy-dark placeholder:text-esy-muted focus:border-esy-green focus:bg-white focus:outline-none focus:ring-4 focus:ring-esy-green/10"
          />
        </div>
      )}

      <div className="mt-5 flex gap-2">
        {!editing && !s.notes && (
          <button type="button" onClick={() => setEditing(true)} className="btn-secondary flex-1 px-3">
            <NotebookPen className="size-4" /> Notes
          </button>
        )}
        <button
          type="button"
          onClick={() => updateCheckIn(def.id, { done: !s.done })}
          className={`${s.done ? 'btn-secondary' : 'btn-primary'} flex-1 px-3`}
        >
          {s.done ? (
            <>
              <RotateCcw className="size-4" /> Undo
            </>
          ) : (
            <>
              <Check className="size-4" strokeWidth={2.5} /> Complete
            </>
          )}
        </button>
      </div>
    </article>
  )
}

export default function CheckIns() {
  const { resetAll } = useProgress()
  const [confirming, setConfirming] = useState(false)
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {checkIns.map((c) => (
          <CheckInCard key={c.id} def={c} />
        ))}
      </div>
      <div className="flex items-center justify-end gap-2 text-xs">
        {confirming ? (
          <>
            <span className="text-esy-muted">Clear all ticks, completed days and notes on this device?</span>
            <button
              type="button"
              onClick={() => {
                resetAll()
                setConfirming(false)
              }}
              className="rounded-lg bg-esy-dark px-2.5 py-1 font-semibold text-white"
            >
              Reset
            </button>
            <button type="button" onClick={() => setConfirming(false)} className="rounded-lg px-2.5 py-1 font-medium text-esy-muted hover:text-esy-charcoal">
              Cancel
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 font-medium text-esy-muted transition hover:text-esy-charcoal"
          >
            <RotateCcw className="size-3.5" /> Reset saved progress
          </button>
        )}
      </div>
    </div>
  )
}
