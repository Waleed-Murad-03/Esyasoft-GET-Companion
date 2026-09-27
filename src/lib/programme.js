import { PROGRAM_START_DATE, PROGRAM_TOTAL_DAYS } from '../data/journeyData'
import { diffDays, parseISO } from './dates'

/** Single place where "which programme day is it?" is computed. */
export function getProgrammePosition(todayISO) {
  const rawDay = diffDays(parseISO(todayISO), parseISO(PROGRAM_START_DATE)) + 1
  const phase = rawDay < 1 ? 'before' : rawDay > PROGRAM_TOTAL_DAYS ? 'after' : 'during'
  const currentDay = Math.min(Math.max(rawDay, 0), PROGRAM_TOTAL_DAYS)
  return { rawDay, phase, currentDay }
}
