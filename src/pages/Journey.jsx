import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LocateFixed } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { StageCalendar, StageSelector } from '../components/journey/CalendarGrid'
import DayDetailsDrawer from '../components/journey/DayDetailsDrawer'
import WhatComesNext from '../components/journey/WhatComesNext'
import { useProgress } from '../context/progress'
import { journeyStages, stageForDay } from '../data/journeyData'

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

  return (
    <>
      <PageHeader
        eyebrow="My 90 Days"
        title="Your 90-day journey"
        description="Three stages, ninety days — from orientation to specialization. Choose a stage, then select any day for details, speakers and preparation."
        aside={
          journey.todayEntry && (
            <button type="button" onClick={jumpToToday} className="btn-secondary">
              <LocateFixed className="size-4" /> Jump to today
            </button>
          )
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

        <div key={stageId} className="mt-8 animate-fade-in">
          <StageCalendar days={journey.days} stage={stage} onSelect={select} highlightDay={highlightDay} />
        </div>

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
