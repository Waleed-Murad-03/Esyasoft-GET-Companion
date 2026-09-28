import { createContext, useContext } from 'react'

export const GuideContext = createContext(null)

/** The selected guide (GET or Employee) and which pages it shows. */
export function useGuide() {
  const ctx = useContext(GuideContext)
  if (!ctx) throw new Error('useGuide must be used within GuideProvider')
  return ctx
}