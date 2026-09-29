import { useCallback, useMemo } from 'react'
import { GuideContext } from './guide'
import { DEFAULT_GUIDE, GUIDES } from '../config/guides'
import { useLocalStorage } from '../hooks/useLocalStorage'

/** Top-level route of a path: "/learn#technology" -> "/learn". */
const pageOf = (path) => '/' + (path.split(/[?#]/)[0].split('/')[1] || '')

export function GuideProvider({ children }) {
  const [guideId, setGuideId] = useLocalStorage('guide', DEFAULT_GUIDE)
  const guide = GUIDES.find((g) => g.id === guideId) || GUIDES.find((g) => g.id === DEFAULT_GUIDE)
  const hasPage = useCallback((path) => guide.pages.includes(pageOf(path)), [guide])
  const hasSection = useCallback((id) => !guide.hiddenSections?.includes(id), [guide])
  const value = useMemo(() => ({ guide, setGuide: setGuideId, hasPage, hasSection }), [guide, setGuideId, hasPage, hasSection])
  return <GuideContext.Provider value={value}>{children}</GuideContext.Provider>
}