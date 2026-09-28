import { LayoutGrid, CalendarCheck2, Sparkles, ClipboardList, Contact, CalendarDays } from 'lucide-react'

/**
 * External system links.
 * Internal URLs have NOT been provided — they are intentionally `null`.
 * Paste the real URL to activate a link; `null` renders as "Link to be configured".
 */
export const externalLinks = {
  zoho: 'https://people.zoho.com/esyasoftholding/zp',
  zohoAttendanceLeave: null,
  zohoHolidayCalendar: null,
}

/** Tools listed on the Resources page. */
export const tools = [
  { id: 'zoho', label: 'Zoho People', description: 'Employee profile and onboarding', href: externalLinks.zoho },
  { id: 'attendance', label: 'Attendance & Leave', description: 'Apply for and track leave in Zoho', href: externalLinks.zohoAttendanceLeave },
  { id: 'holidays', label: 'Holiday calendar', description: 'Official holiday list in Zoho', href: externalLinks.zohoHolidayCalendar },
]

/**
 * Home › Quick actions.
 * - `to`     → in-app route
 * - `href`   → external link (null = not configured yet)
 * - `action` → 'open-chat' opens the global assistant
 */
export const quickActions = [
  { id: 'zoho', label: 'Zoho', description: 'Profile & onboarding', icon: LayoutGrid, href: externalLinks.zoho },
  { id: 'attendance', label: 'Attendance & Leave', description: 'Managed through Zoho', icon: CalendarCheck2, href: externalLinks.zohoAttendanceLeave },
  { id: 'assistant', label: 'Ask Volt', description: 'Instant answers about the GET programme', icon: Sparkles, action: 'open-chat' },
  { id: 'onboarding', label: 'Onboarding', description: 'Documents, Zoho & arrival', icon: ClipboardList, to: '/onboarding' },
  { id: 'contacts', label: 'Who to Contact', description: 'Travel, logistics & HR', icon: Contact, to: '/resources#contacts' },
  { id: 'calendar', label: 'View Calendar', description: 'Your first 90 days', icon: CalendarDays, to: '/journey' },
]
