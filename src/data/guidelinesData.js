import { LogOut, MoonStar, BedDouble, Wine, CalendarCheck2 } from 'lucide-react'

/** Daily schedule. Exact break times are not fixed — only durations are shown. */
export const dailySchedule = {
  start: '9:30 AM',
  end: 'Depends on the day’s session / content',
  workingDays: 'Monday – Friday',
  weekends: 'Saturday & Sunday are normally off, unless a specific programme activity is communicated.',
  // Shape of a typical day, left to right. `weight` sets relative width only.
  flow: [
    { kind: 'start', label: 'Start', detail: '9:30 AM' },
    { kind: 'session', label: 'Session', weight: 3 },
    { kind: 'break', label: 'Tea break', detail: '~20 min', weight: 1 },
    { kind: 'session', label: 'Session', weight: 3 },
    { kind: 'lunch', label: 'Lunch', detail: '~1 hour', weight: 2 },
    { kind: 'session', label: 'Session', weight: 3 },
    { kind: 'break', label: 'Tea break', detail: '~20 min', weight: 1 },
    { kind: 'session', label: 'Session', weight: 3 },
    { kind: 'end', label: 'End', detail: 'Varies' },
  ],
}

export const dressCode = [
  { when: 'Days 1–2', what: 'Official Esyasoft T-shirt', detail: 'Supplied in your welcome kit.' },
  { when: 'After orientation', what: 'Business casual', detail: 'Neat, professional everyday wear.' },
]

export const conductRules = [
  { id: 'sign-out', icon: LogOut, title: 'Sign out when leaving', text: 'Follow the required sign-out process whenever you leave the building.' },
  { id: 'return', icon: MoonStar, title: 'Return before 10:00 PM', text: 'Return according to programme / campus instructions.' },
  { id: 'overnight', icon: BedDouble, title: 'Staying out overnight?', text: 'Inform your designated manager as early as possible.' },
  { id: 'alcohol', icon: Wine, title: 'No alcohol on campus', text: 'Alcohol is not permitted within the campus.' },
  { id: 'zoho', icon: CalendarCheck2, title: 'Attendance via Zoho', text: 'Attendance, leave and holiday processes are handled through Zoho.' },
]
