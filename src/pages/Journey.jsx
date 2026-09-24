import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CalendarCheck2, Mic2 } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { ProgressRing } from '../components/ui/primitives'
import CalendarGrid, { JourneyStrip, Legend } from '../components/journey/CalendarGrid'
import DayDetailsDrawer from '../components/journey/DayDetailsDrawer'
import WhatComesNext from '../components/journey/WhatComesNext'
import { useProgress } from '../context/progress'
import { formatShort } from '../lib/dates'

export default function Journey() {
  const { journey } = useProgress()
  const [params, setParams] = useSearchParams()
  const openDay = Number(params.get('day')) || null
  const selected = openDay ? journey.days.find((d) => d.day === openDay) : null

  const select = useCallback(
    (entry) => {
      const next = new URLSearchParams(params)
      if (entry) next.set('day', String(entry.day))
      else next.delete('day')
      setParams(next, { replace: true, preventScrollReset: true })
    },
    [params, setParams],
  )

  const idx = selected ? selected.day - 1 : -1
  const first = journey.days[0]
  const last = journey.days[journey.days.length - 1]
  const confirmedSessions = journey.days.filter((d) => d.confirmed && d.speakers.length).length

  return (
    <>
      <PageHeader
        eyebrow="My 30 Days"
        title="Your first 30 days"
        description="Every day of your first month in one view — from orientation to your Day 30 reflection. Select any day for details, speakers and preparation."
        aside={
          <div className="flex items-center gap-5 rounded-2xl border border-esy-border bg-white p-4 pr-6 shadow-card">
            <ProgressRing value={journey.percent} size={84} stroke={8}>
              <span className="text-lg font-bold text-esy-dark tabular-nums">{journey.percent}%</span>
            </ProgressRing>
            <dl className="grid gap-2 text-sm">
              <div className="flex items-center gap-2">
                <CalendarCheck2 className="size-4 text-esy-green" aria-hidden="true" />
                <dt className="sr-only">Sessions completed</dt>
                <dd>
                  <span className="font-semibold text-esy-dark tabular-nums">
                    {journey.activitiesDone}/{journey.activitiesTotal}
                  </span>{' '}
                  activities completed
                </dd>
              </div>
              <div className="flex items-center gap-2">
                <Mic2 className="size-4 text-esy-green" aria-hidden="true" />
                <dt className="sr-only">Confirmed sessions</dt>
                <dd>
                  <span className="font-semibold text-esy-dark tabular-nums">{confirmedSessions}</span> expert-led sessions
                </dd>
              </div>
              <p className="text-xs text-esy-muted">
                {formatShort(first.date)} – {formatShort(last.date)} {last.date.slice(0, 4)}
              </p>
            </dl>
          </div>
        }
      />

      <div className="container-page py-10">
        <div className="card mb-10 p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-esy-dark">
              {journey.phase === 'during' && <>You are on <span className="text-esy-green">Day {journey.currentDay}</span> of 30</>}
              {journey.phase === 'before' && <>Your journey starts in {journey.daysUntilStart} day{journey.daysUntilStart === 1 ? '' : 's'}</>}
              {journey.phase === 'after' && <>You have completed your first 30 days</>}
            </p>
            <Legend />
          </div>
          <JourneyStrip days={journey.days} onSelect={select} />
          <div className="mt-2 flex justify-between text-[11px] font-medium text-esy-muted">
            <span>Day 1</span>
            <span>Day 15</span>
            <span>Day 30</span>
          </div>
        </div>

        <CalendarGrid days={journey.days} onSelect={select} />

        <div className="mt-16">
          <WhatComesNext />
        </div>
      </div>

      {selected && (
        <DayDetailsDrawer
          entry={selected}
          onClose={() => select(null)}
          hasPrev={idx > 0}
          hasNext={idx < journey.days.length - 1}
          onPrev={() => select(journey.days[idx - 1])}
          onNext={() => select(journey.days[idx + 1])}
        />
      )}
    </>
  )
}
