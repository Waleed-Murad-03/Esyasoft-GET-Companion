import { PROGRAMME, STORAGE_PREFIX } from '../config/programme'

/** Parse 'YYYY-MM-DD' as a local date (avoids UTC off-by-one). */
export function parseISO(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function toISO(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function diffDays(a, b) {
  const ms = parseISO(toISO(a)) - parseISO(toISO(b))
  return Math.round(ms / 86400000)
}

// Fixed English labels keep formatting identical across browsers/locales (e.g. "Sep", never "Sept").
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export const dayOfMonth = (iso) => parseISO(iso).getDate()
export const monthShort = (iso) => MONTHS[parseISO(iso).getMonth()].slice(0, 3)
export const weekdayShort = (iso) => WEEKDAYS[parseISO(iso).getDay()].slice(0, 3)
export const formatShort = (iso) => `${String(dayOfMonth(iso)).padStart(2, '0')} ${monthShort(iso)}`
export const formatMedium = (iso) => `${weekdayShort(iso)} ${dayOfMonth(iso)} ${monthShort(iso)}`
export const formatLong = (iso) => {
  const d = parseISO(iso)
  return `${WEEKDAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

const PREVIEW_KEY = `${STORAGE_PREFIX}preview-date`
const ISO_RE = /^\d{4}-\d{2}-\d{2}$/

/**
 * The "today" used across the app. Resolution order:
 * 1. ?date=YYYY-MM-DD in the URL (remembered for the browser session)
 * 2. PROGRAMME.demoDate
 * 3. The real current date
 */
export function resolveToday() {
  try {
    const param = new URLSearchParams(window.location.search).get('date')
    if (param === 'today') sessionStorage.removeItem(PREVIEW_KEY)
    else if (param && ISO_RE.test(param)) sessionStorage.setItem(PREVIEW_KEY, param)
    const stored = sessionStorage.getItem(PREVIEW_KEY)
    if (stored && ISO_RE.test(stored)) return { iso: stored, isPreview: true }
  } catch {
    /* storage unavailable — fall through */
  }
  if (PROGRAMME.demoDate && ISO_RE.test(PROGRAMME.demoDate)) return { iso: PROGRAMME.demoDate, isPreview: true }
  return { iso: toISO(new Date()), isPreview: false }
}
