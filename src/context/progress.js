import { createContext, useContext } from 'react'

export const ProgressContext = createContext(null)

/** Access journey, checklist and check-in progress. */
export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
