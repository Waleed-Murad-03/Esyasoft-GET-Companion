import { LogOut, MoonStar, BedDouble, Wine, Shirt } from 'lucide-react'

/** Daily schedule. Tea-break times are approximate. */
export const dailySchedule = {
  start: '9:30 AM',
  end: '5:30 PM',
  workingDays: 'Monday – Friday',
  weekends: 'Saturday & Sunday are normally off, unless a specific programme activity is communicated.',
  // A typical day, left to right, drawn to scale (24-hour times).
  flow: [
    { kind: 'session', label: 'Session', from: '9:30', to: '11:30' },
    { kind: 'break', label: 'Tea break', from: '11:30', to: '11:50' },
    { kind: 'session', label: 'Session', from: '11:50', to: '13:30' },
    { kind: 'lunch', label: 'Lunch', from: '13:30', to: '14:30' },
    { kind: 'session', label: 'Session', from: '14:30', to: '15:40' },
    { kind: 'break', label: 'Tea break', from: '15:40', to: '16:00' },
    { kind: 'session', label: 'Session', from: '16:00', to: '17:30' },
  ],
}
export const dressCode = [
  { when: 'Days 1–2', what: 'Official Esyasoft T-shirt', detail: 'Supplied in your welcome kit.' },
  { when: 'After orientation', what: 'Business casual', detail: 'Neat, professional everyday wear.' },
]

export const conductRules = [
  { id: 'sign-out', icon: LogOut, title: 'Sign out whenever you leave the building', text: 'Follow the required sign-out process whenever you leave the building.' },
  { id: 'return', icon: MoonStar, title: 'Be back on campus by 10:00 PM', text: 'Return according to programme / campus instructions.' },
  { id: 'overnight', icon: BedDouble, title: 'Staying out overnight? Tell your manager early', text: 'Inform your designated manager as early as possible.' },
  { id: 'alcohol', icon: Wine, title: 'No alcohol on campus', text: 'Alcohol is not permitted within the campus.' },
  { id: 'dress', icon: Shirt, title: 'Business casual dress code', text: 'Neat, professional everyday wear.' },
]
