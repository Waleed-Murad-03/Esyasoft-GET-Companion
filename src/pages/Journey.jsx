import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LocateFixed } from 'lucide-react'
import { SectionHeader } from '../components/ui/primitives'
import { JourneyCalendar } from '../components/journey/CalendarGrid'
import WhatComesNext from '../components/journey/WhatComesNext'
import { useProgress } from '../context/progress'

const scrollToDay = (day) =>
  requestAnimationFrame(() => document.querySelector(`[data-day="${day}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }))

export default function Journey() {
  const { journey } = useProgress()
  const [params, setParams] = useSearchParams()
  // The flipped card lives in the URL (?day=N), so links from Home open that day already turned over.
  const flippedDay = Number(params.get('day')) || null
  const [highlightDay, setHighlightDay] = useState(null)

  useEffect(() => {
    if (flippedDay) scrollToDay(flippedDay)
    // Only when arriving on the page; clicks inside the calendar should not scroll.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggle = useCallback(
    (entry) => {
      const next = new URLSearchParams(params)
      if (entry.day === flippedDay) next.delete('day')
      else next.set('day', String(entry.day))
      setParams(next, { replace: true, preventScrollReset: true })
    },
    [params, setParams, flippedDay],
  )

  const jumpToToday = () => {
    const day = journey.todayEntry?.day
    if (!day) return
    setHighlightDay(day)
    scrollToDay(day)
    setTimeout(() => setHighlightDay(null), 2200)
  }

  return (
    <div className="container-page py-12">
      <SectionHeader
        title="Your 90-day journey"
        action={
          journey.todayEntry && (
            <button type="button" onClick={jumpToToday} className="btn-secondary">
              <LocateFixed className="size-4" /> Jump to today
            </button>
          )
        }
      />

      <div className="mt-8">
        <JourneyCalendar days={journey.days} flippedDay={flippedDay} onToggle={toggle} highlightDay={highlightDay} />
      </div>

      <div className="mt-16">
        <WhatComesNext />
      </div>
    </div>
  )
}
