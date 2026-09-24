import { LayoutGrid, CalendarCheck2, MessagesSquare, Laptop, Building, CalendarDays } from 'lucide-react'

/**
 * External / internal system links.
 * Internal URLs have NOT been provided — they are intentionally left as `null`.
 * Paste the real URL to activate a link; `null` renders as "Link to be configured".
 */
export const externalLinks = {
  zoho: null,
  zohoAttendanceLeave: null,
  zohoHolidayCalendar: null,
}

/**
 * Home › Quick actions.
 * - `to`   → in-app route (always works)
 * - `href` → external link (null = not configured yet)
 */
export const quickActions = [
  {
    id: 'zoho',
    label: 'Zoho',
    description: 'Profile & onboarding',
    icon: LayoutGrid,
    href: externalLinks.zoho,
  },
  {
    id: 'attendance',
    label: 'Attendance & Leave',
    description: 'Managed through Zoho',
    icon: CalendarCheck2,
    href: externalLinks.zohoAttendanceLeave,
  },
  {
    id: 'ask-hr',
    label: 'Ask HR',
    description: 'Instant answers from the FAQ',
    icon: MessagesSquare,
    to: '/resources#ask-hr',
  },
  {
    id: 'it',
    label: 'IT Support',
    description: 'Laptop & access issues',
    icon: Laptop,
    to: '/resources#support',
  },
  {
    id: 'facility',
    label: 'Facility Support',
    description: 'Building & accommodation',
    icon: Building,
    to: '/resources#support',
  },
  {
    id: 'calendar',
    label: 'View Calendar',
    description: 'Your first 30 days',
    icon: CalendarDays,
    to: '/journey',
  },
]
