import { useState } from 'react'
import {
  UserRound, Landmark, GraduationCap, FileBadge, PhoneCall, MapPin, ListPlus, CalendarCheck2, CalendarX2, PartyPopper,
  Mail, Phone, Hash, ArrowUpRight, Info, Check, RotateCcw, NotebookPen,
} from 'lucide-react'
import { benefits } from '../../data/benefitsData'
import { supportContacts } from '../../data/contacts'
import { externalLinks } from '../../data/links'
import { checkIns } from '../../data/onboardingData'
import { useProgress } from '../../context/progress'
import { IconTile, NotConfigured, ProgressBar } from '../ui/primitives'

/* ─────────────────────────── Zoho ─────────────────────────── */
const zohoSteps = [
  { icon: UserRound, label: 'Personal details' },
  { icon: Landmark, label: 'Bank details' },
  { icon: GraduationCap, label: 'University / degree information' },
  { icon: FileBadge, label: 'Certificates' },
  { icon: PhoneCall, label: 'Emergency contacts' },
  { icon: MapPin, label: 'Address information' },
  { icon: ListPlus, label: 'Other requested profile information' },
]
const zohoUses = [
  { icon: CalendarCheck2, label: 'Attendance' },
  { icon: CalendarX2, label: 'Leave' },
  { icon: PartyPopper, label: 'Holidays' },
]

export function ZohoSection() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
      <div className="card p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">From Day 1</p>
            <h3 className="mt-1.5 text-lg font-bold">Complete your Zoho onboarding</h3>
            <p className="mt-1 text-sm text-esy-text">You’ll receive a Zoho onboarding link on Day 1. Use it to complete:</p>
          </div>
        </div>
        <ol className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {zohoSteps.map((s, i) => (
            <li key={s.label} className="flex items-center gap-3 rounded-xl border border-esy-border px-3.5 py-3">
              <span className="text-xs font-bold tabular-nums text-esy-green">{String(i + 1).padStart(2, '0')}</span>
              <s.icon className="size-4 text-esy-charcoal" strokeWidth={1.75} aria-hidden="true" />
              <span className="text-sm font-medium text-esy-dark">{s.label}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="relative overflow-hidden rounded-2xl bg-esy-dark p-6 text-white sm:p-7">
        <div className="grid-motif pointer-events-none absolute inset-0" />
        <div className="relative flex h-full flex-col">
          <h3 className="text-lg font-bold text-white">Zoho is also used for</h3>
          <ul className="mt-5 grid grid-cols-3 gap-2.5">
            {zohoUses.map((u) => (
              <li key={u.label} className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-2 py-4 text-center">
                <u.icon className="size-5 text-esy-green-accent" strokeWidth={1.75} aria-hidden="true" />
                <span className="text-xs font-semibold text-white">{u.label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-white/55">
            <Info className="mt-px size-3.5 shrink-0" aria-hidden="true" />
            The GET Companion doesn’t connect to Zoho. Use the link shared by HR.
          </p>
          <div className="mt-auto pt-5">
            {externalLinks.zoho ? (
              <a href={externalLinks.zoho} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Open Zoho <ArrowUpRight className="size-4" />
              </a>
            ) : (
              <span className="inline-flex items-center rounded-full border border-dashed border-white/20 px-3 py-1 text-[11px] font-medium text-white/50">
                Zoho link to be configured
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────── Benefits ─────────────────────────── */
export function Benefits() {
  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((b) => (
          <li key={b.id} className="card card-hover flex gap-4 p-5">
            <IconTile icon={b.icon} tone="green" />
            <div>
              <h3 className="text-[15px] font-bold uppercase tracking-wide">{b.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-esy-text">{b.description}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-esy-muted">Coverage amounts, policy terms and eligibility are shared by HR.</p>
    </div>
  )
}

/* ─────────────────────────── Support ─────────────────────────── */
export function SupportCard({ contact }) {
  const channels = [
    contact.email && { icon: Mail, value: contact.email, href: `mailto:${contact.email}` },
    contact.phone && { icon: Phone, value: contact.phone, href: `tel:${contact.phone}` },
    contact.channel && { icon: Hash, value: contact.channel },
  ].filter(Boolean)
  const dark = contact.emphasis
  return (
    <article
      className={`flex h-full flex-col rounded-2xl border p-5 ${
        dark ? 'border-esy-dark bg-esy-dark text-white' : 'card card-hover'
      }`}
    >
      <div className="flex items-center gap-3">
        <IconTile icon={contact.icon} tone={dark ? 'light' : 'green'} />
        <h3 className={`text-[15px] font-bold ${dark ? 'text-white' : ''}`}>{contact.title}</h3>
      </div>
      <ul className="mt-4 flex-1 space-y-1.5">
        {contact.helpsWith.map((h) => (
          <li key={h} className={`flex gap-2 text-sm ${dark ? 'text-white/75' : 'text-esy-text'}`}>
            <span className={`mt-2 size-1 shrink-0 rounded-full ${dark ? 'bg-esy-green-accent' : 'bg-esy-green'}`} aria-hidden="true" />
            {h}
          </li>
        ))}
      </ul>
      <div className={`mt-5 border-t pt-4 ${dark ? 'border-white/10' : 'border-esy-border'}`}>
        {channels.length ? (
          <ul className="space-y-1.5">
            {channels.map((c) => (
              <li key={c.value} className="flex items-center gap-2 text-sm font-medium">
                <c.icon className="size-4 text-esy-green" aria-hidden="true" />
                {c.href ? <a href={c.href} className="hover:underline">{c.value}</a> : c.value}
              </li>
            ))}
          </ul>
        ) : dark ? (
          <span className="inline-flex items-center rounded-full border border-dashed border-white/20 px-2 py-0.5 text-[11px] font-medium text-white/50">
            Contact details to be configured
          </span>
        ) : (
          <NotConfigured label="Contact details to be configured" />
        )}
      </div>
    </article>
  )
}

export function SupportDirectory() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {supportContacts.map((c) => (
        <SupportCard key={c.id} contact={c} />
      ))}
    </div>
  )
}

/* ─────────────────────────── Check-ins ─────────────────────────── */
function CheckInCard({ def }) {
  const { journey, checkIns: state, updateCheckIn } = useProgress()
  const s = state[def.id] || {}
  const [editing, setEditing] = useState(false)
  const due = journey.phase === 'after' || journey.currentDay >= def.dueDay
  const statusLabel = s.done ? 'Completed' : due ? 'Due now' : `Opens Day ${def.dueDay}`

  return (
    <article className={`card flex flex-col p-6 ${s.done ? 'border-esy-green-light' : ''}`}>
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
      <h3 className="mt-3 text-lg font-bold">{def.title}</h3>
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
            <NotebookPen className="size-4" /> Add notes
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
              <Check className="size-4" strokeWidth={2.5} /> Mark complete
            </>
          )}
        </button>
      </div>
    </article>
  )
}

export function CheckIns() {
  const { journey, tasksDone, tasksTotal, checkInsDone, checkInsTotal, resetAll } = useProgress()
  const stats = [
    { label: 'Days completed', done: journey.activitiesDone, total: journey.activitiesTotal },
    { label: 'Onboarding tasks', done: tasksDone, total: tasksTotal },
    { label: 'Check-ins', done: checkInsDone, total: checkInsTotal },
  ]
  return (
    <div className="space-y-5">
      <div className="card grid gap-6 p-6 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="mb-2 flex items-baseline justify-between">
              <span className="text-sm font-medium text-esy-charcoal">{s.label}</span>
              <span className="text-xl font-bold tabular-nums text-esy-dark">
                {s.done}
                <span className="text-sm font-medium text-esy-muted">/{s.total}</span>
              </span>
            </div>
            <ProgressBar value={(s.done / s.total) * 100} />
          </div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {checkIns.map((c) => (
          <CheckInCard key={c.id} def={c} />
        ))}
      </div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Reset all progress, checklist items and check-in notes saved on this device?')) resetAll()
          }}
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-esy-muted transition hover:text-esy-charcoal"
        >
          <RotateCcw className="size-3.5" /> Reset saved progress
        </button>
      </div>
    </div>
  )
}
