import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CalendarCheck2, Mic2, LocateFixed } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { ProgressRing, SectionHeader } from '../components/ui/primitives'
import { Legend, StageCalendar, StageSelector } from '../components/journey/CalendarGrid'
import DayDetailsDrawer from '../components/journey/DayDetailsDrawer'
import WhatComesNext from '../components/journey/WhatComesNext'
import CheckIns from '../components/journey/CheckIns'
import { useProgress } from '../context/progress'
import { journeyStages, stageForDay } from '../data/journeyData'
import { formatShort } from '../lib/dates'

export default function Journey() {
  const { journey } = useProgress()
  const [params, setParams] = useSearchParams()
  const openDay = Number(params.get('day')) || null
  const selected = openDay ? journey.days.find((d) => d.day === openDay) : null

  const defaultStage = stageForDay(openDay || Math.max(journey.currentDay, 1)).id
  const [stageId, setStageId] = useState(defaultStage)
  const [highlightDay, setHighlightDay] = useState(null)
  const stage = journeyStages.find((s) => s.id === stageId)

  // Keep the visible stage in sync when a day is opened from elsewhere (e.g. Home).
  useEffect(() => {
    if (openDay) setStageId(stageForDay(openDay).id)
  }, [openDay])

  const select = useCallback(
    (entry) => {
      const next = new URLSearchParams(params)
      if (entry) next.set('day', String(entry.day))
      else next.delete('day')
      setParams(next, { replace: true, preventScrollReset: true })
    },
    [params, setParams],
  )

  const jumpToToday = () => {
    const day = journey.todayEntry?.day
    if (!day) return
    setStageId(stageForDay(day).id)
    setHighlightDay(day)
    requestAnimationFrame(() =>
      document.querySelector(`[data-day="${day}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
    )
    setTimeout(() => setHighlightDay(null), 2200)
  }

  const idx = selected ? selected.day - 1 : -1
  const first = journey.days[0]
  const last = journey.days[journey.days.length - 1]
  const confirmedSessions = journey.days.filter((d) => !d.contentPending && d.speakers.length).length

  return (
    <>
      <PageHeader
        eyebrow="My 90 Days"
        title="Your 90-day journey"
        description="Three stages, ninety days — from orientation to specialization. Choose a stage, then select any day for details, speakers and preparation."
        aside={
          <div className="flex items-center gap-5 rounded-2xl border border-esy-border bg-white p-4 pr-6 shadow-card">
            <ProgressRing value={journey.percent} size={84} stroke={8}>
              <span className="text-lg font-bold tabular-nums text-esy-dark">{journey.percent}%</span>
            </ProgressRing>
            <dl className="grid gap-2 text-sm">
              <div className="flex items-center gap-2">
                <CalendarCheck2 className="size-4 text-esy-green" aria-hidden="true" />
                <dt className="sr-only">Programme days completed</dt>
                <dd>
                  <span className="font-semibold tabular-nums text-esy-dark">
                    {journey.activitiesDone}/{journey.activitiesTotal}
                  </span>{' '}
                  programme days completed
                </dd>
              </div>
              <div className="flex items-center gap-2">
                <Mic2 className="size-4 text-esy-green" aria-hidden="true" />
                <dt className="sr-only">Expert-led sessions</dt>
                <dd>
                  <span className="font-semibold tabular-nums text-esy-dark">{confirmedSessions}</span> expert-led sessions confirmed
                </dd>
              </div>
              <p className="text-xs text-esy-muted">
                {formatShort(first.date)} {first.date.slice(0, 4)} – {formatShort(last.date)} {last.date.slice(0, 4)}
              </p>
            </dl>
          </div>
        }
      />

      <div className="container-page py-10">
        <StageSelector
          days={journey.days}
          selected={stageId}
          onSelect={setStageId}
          currentDay={journey.currentDay}
          phase={journey.phase}
        />

        <div className="mt-8 mb-6 flex flex-col gap-4 border-b border-esy-border pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-esy-dark">
              Days {stage.from}–{stage.to} · <span className="text-esy-green">{stage.label}</span>
            </p>
            <p className="mt-0.5 text-xs text-esy-muted">
              {journey.phase === 'during' && <>You are on Day {journey.currentDay} of 90.</>}
              {journey.phase === 'before' && <>Your journey starts in {journey.daysUntilStart} day{journey.daysUntilStart === 1 ? '' : 's'}.</>}
              {journey.phase === 'after' && <>You have completed your first 90 days.</>}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <Legend />
            {journey.todayEntry && (
              <button type="button" onClick={jumpToToday} className="btn-secondary shrink-0 self-start py-2">
                <LocateFixed className="size-4" /> Jump to today
              </button>
            )}
          </div>
        </div>

        <div key={stageId} className="animate-fade-in">
          <StageCalendar days={journey.days} stage={stage} onSelect={select} highlightDay={highlightDay} />
        </div>

        <section id="check-ins" className="mt-16" aria-labelledby="checkins-title">
          <SectionHeader
            eyebrow="Check-ins"
            title={<span id="checkins-title">Pause and reflect</span>}
            description="Short, professional check-ins across your 90 days to make sure you have what you need."
          />
          <CheckIns />
        </section>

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
