import { useCallback, useMemo } from 'react'
import { ProgressContext } from './progress'
import { journeyDays, PROGRAM_TOTAL_DAYS, stageForDay } from '../data/journeyData'
import { getProgrammePosition } from '../lib/programme'
import { onboardingTasks, checkIns as checkInDefs } from '../data/onboardingData'
import { resolveToday } from '../lib/dates'
import { useLocalStorage } from '../hooks/useLocalStorage'

const EMPTY = {}
const isActivity = (d) => d.type === 'session' || d.type === 'event'

/**
 * Visual status of a day.
 * Past programme days count as completed by default; the trainee can un-mark them ("unmarked").
 * `contentPending` is an independent flag (details not yet supplied).
 */
function statusFor(entry, todayISO, overrides) {
  if (entry.date === todayISO) return 'today'
  if (entry.type === 'weekend') return 'weekend'
  if (entry.type === 'holiday') return 'holiday'
  const override = overrides[entry.day]
  if (override === true) return 'completed'
  if (override === false) return entry.date < todayISO ? 'unmarked' : 'upcoming'
  return entry.date < todayISO ? 'completed' : 'upcoming'
}

export function ProgressProvider({ children }) {
  const today = useMemo(() => resolveToday(), [])
  const [dayOverrides, setDayOverrides, resetDays] = useLocalStorage('days', EMPTY)
  const [tasks, setTasks, resetTasks] = useLocalStorage('tasks', EMPTY)
  const [checkIns, setCheckIns, resetCheckIns] = useLocalStorage('checkins', EMPTY)

  const journey = useMemo(() => {
    const days = journeyDays.map((d) => {
      const status = statusFor(d, today.iso, dayOverrides)
      const done = dayOverrides[d.day] === true || (dayOverrides[d.day] !== false && d.date < today.iso)
      return { ...d, status, isDone: isActivity(d) && done, isSpecial: d.type === 'event' }
    })

    const { rawDay, phase, currentDay } = getProgrammePosition(today.iso)
    const todayEntry = days.find((d) => d.date === today.iso) || null
    const future = days.filter((d) => d.date > today.iso && isActivity(d))
    const confirmedFuture = future.filter((d) => !d.contentPending)
    const activities = days.filter(isActivity)

    return {
      days,
      phase,
      currentDay,
      totalDays: PROGRAM_TOTAL_DAYS,
      currentStage: stageForDay(Math.max(currentDay, 1)),
      daysUntilStart: phase === 'before' ? 1 - rawDay : 0,
      percent: Math.round((currentDay / PROGRAM_TOTAL_DAYS) * 100),
      todayEntry,
      nextEntry: future[0] || null,
      upcoming: (confirmedFuture.length ? confirmedFuture : future).slice(0, 3),
      activitiesTotal: activities.length,
      activitiesDone: days.filter((d) => d.isDone).length,
    }
  }, [today.iso, dayOverrides])

  const toggleDayComplete = useCallback(
    (entry) => {
      setDayOverrides((prev) => {
        const current = prev[entry.day] ?? entry.date < today.iso
        return { ...prev, [entry.day]: !current }
      })
    },
    [setDayOverrides, today.iso],
  )

  const toggleTask = useCallback((id) => setTasks((prev) => ({ ...prev, [id]: !prev[id] })), [setTasks])

  const updateCheckIn = useCallback(
    (id, patch) => setCheckIns((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } })),
    [setCheckIns],
  )

  const resetAll = useCallback(() => {
    resetDays()
    resetTasks()
    resetCheckIns()
  }, [resetDays, resetTasks, resetCheckIns])

  const value = useMemo(() => {
    const tasksDone = onboardingTasks.filter((t) => tasks[t.id]).length
    const checkInsDone = checkInDefs.filter((c) => checkIns[c.id]?.done).length
    return {
      today,
      journey,
      toggleDayComplete,
      tasks,
      toggleTask,
      tasksDone,
      tasksTotal: onboardingTasks.length,
      checkIns,
      updateCheckIn,
      checkInsDone,
      checkInsTotal: checkInDefs.length,
      resetAll,
    }
  }, [today, journey, toggleDayComplete, tasks, toggleTask, checkIns, updateCheckIn, resetAll])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}
