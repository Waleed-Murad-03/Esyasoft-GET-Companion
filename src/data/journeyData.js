/**
 * YOUR FIRST 90 DAYS — programme data.
 *
 * HOW TO UPDATE (no UI changes needed)
 * ------------------------------------
 * 1. PROGRAM_START_DATE is Day 1. Every day number is derived from it.
 * 2. Add confirmed programme content to `programmeSessions`, keyed by date.
 *    Any weekday without an entry automatically shows as "Details coming soon".
 * 3. Add public / company holidays to `holidays`.
 * 4. Rename or re-range the three stages in `journeyStages`.
 *
 * Only add officially confirmed titles and speakers — never placeholders.
 */

/** Day 1 of the programme (Monday). Assumed: two orientation days before the first known session on 9 Sep. */
export const PROGRAM_START_DATE = '2026-09-07'
export const PROGRAM_TOTAL_DAYS = 90

/** The three 30-day stages. Edit names/descriptions freely. */
export const journeyStages = [
  { id: 'foundation', label: 'Foundation', from: 1, to: 30, description: 'Orientation, culture and the energy domains Esyasoft works in.' },
  { id: 'development', label: 'Development', from: 31, to: 60, description: 'Business skills and technical foundations.' },
  { id: 'specialization', label: 'Specialization', from: 61, to: 90, description: 'Deeper, role-oriented learning.' },
]

/**
 * Confirmed programme content, keyed by ISO date.
 * Fields: shortTitle (2–3 words for the tile), fullTitle, category, speakers[], description, prep[], type ('session' | 'event')
 * prep items can be strings or in-app links: { label, to }
 */
export const programmeSessions = {
  '2026-09-07': {
    type: 'event',
    shortTitle: 'Leadership Orientation',
    fullTitle: 'Welcome & Leadership Orientation',
    category: 'Leadership Orientation',
    speakers: [],
    description:
      'Your first day at Esyasoft. Get welcomed into the Graduate Engineer Trainee Programme and hear about the company’s direction and the role graduates play in it.',
    prep: [
      'Wear the official Esyasoft T-shirt from your welcome kit',
      { label: 'Review your Day 1 onboarding guide', to: '/onboarding#day-one' },
    ],
  },
  '2026-09-08': {
    type: 'event',
    shortTitle: 'HR & Culture',
    fullTitle: 'HR & Culture Orientation',
    category: 'HR & Culture Orientation',
    speakers: [],
    description:
      'An introduction to Esyasoft’s people practices, culture and workplace guidelines, including Zoho onboarding and the attendance and leave process.',
    prep: [
      'Wear the official Esyasoft T-shirt from your welcome kit',
      { label: 'Open your documents & Zoho checklist', to: '/onboarding#documents' },
    ],
  },
  '2026-09-09': {
    type: 'session',
    shortTitle: 'Project Delivery',
    fullTitle: 'Project Delivery Excellence',
    category: 'Business Capability Development',
    speakers: ['Deependra', 'Sachin'],
    description:
      'How Esyasoft plans, executes and delivers projects for its customers — delivery discipline, quality and the practices that make projects succeed.',
    prep: [],
  },
  '2026-09-10': {
    type: 'session',
    shortTitle: 'Smart Metering',
    fullTitle: 'Smart Meter & Data Acquisition',
    category: 'Domain Foundation',
    speakers: ['Rohit Patki'],
    description: 'An introduction to smart meters and how data is acquired from field devices and brought into utility systems.',
    prep: [{ label: 'Review Smart Utility Solutions', to: '/learn#verticals' }],
  },
  '2026-09-11': {
    type: 'session',
    shortTitle: 'MDMS & Data',
    fullTitle: 'MDMS & Data Intelligence',
    category: 'Domain Foundation',
    speakers: ['Amit Kulkarni', 'Pranav Kashyap'],
    description: 'Meter Data Management Systems (MDMS) and how utility data is processed, managed and turned into intelligence.',
    prep: [{ label: 'See Energy Applications in the Technology Landscape', to: '/learn#technology' }],
  },
  '2026-09-15': {
    type: 'session',
    shortTitle: 'Meters Portfolio',
    fullTitle: 'Smart Meters Portfolio',
    category: 'Domain Foundation',
    speakers: ['Anupam Das'],
    description: 'An overview of the smart meter portfolio and how it fits into utility solutions.',
    prep: [],
  },
  '2026-09-16': {
    type: 'session',
    shortTitle: 'POSH & Soft Skills',
    fullTitle: 'POSH & Soft Skills — Part 1',
    category: 'Business Capability Development',
    speakers: ['Vinol and Team'],
    description:
      'Prevention of Sexual Harassment (POSH) awareness and the first part of the soft-skills track — building a respectful, professional workplace.',
    prep: [{ label: 'Review campus & workplace guidelines', to: '/life#guidelines' }],
  },
  '2026-09-18': {
    type: 'session',
    shortTitle: 'PM & Agile',
    fullTitle: 'Project Management & Agile Practices',
    category: 'Business Capability Development',
    speakers: ['Gopinath Arunachalam', 'Ankit Shrivastava'],
    description: 'Project management fundamentals and Agile ways of working — planning, collaboration and iterative delivery.',
    prep: [],
  },
  '2026-09-21': {
    type: 'session',
    shortTitle: 'BESS & Comms',
    fullTitle: 'BESS & Communication Tech',
    category: 'Domain Foundation',
    speakers: ['Alfred Manohar', 'Kassem Abdallah', 'Saurabh Kumar', 'Dushyant Singh'],
    description: 'Battery Energy Storage Systems (BESS) and the communication technologies that connect energy assets.',
    prep: [{ label: 'Read about BESS', to: '/learn#verticals' }],
  },
  '2026-09-22': {
    type: 'session',
    shortTitle: 'EV Charging',
    fullTitle: 'EV Charging & CPMS',
    category: 'Domain Foundation',
    speakers: ['Ashwin Gautham', 'Kartik Kumar'],
    description: 'EV charging infrastructure and Charge Point Management Systems (CPMS).',
    prep: [{ label: 'Read about E-Mobility', to: '/learn#verticals' }],
  },
  '2026-09-23': {
    type: 'session',
    shortTitle: 'Gas Distribution',
    fullTitle: 'Gas Distribution Network',
    category: 'Domain Foundation',
    speakers: ['Amit Golhani'],
    description: 'An introduction to gas distribution networks and how digital solutions support them.',
    prep: [],
  },
}

/** Holidays within the programme window, keyed by ISO date. Confirm the official list in Zoho. */
export const holidays = {
  '2026-10-02': { name: 'Gandhi Jayanti', description: 'National holiday. Refer to the holiday calendar in Zoho for the official list.' },
}

/** Full Graduate Programme phases (the programme continues beyond 90 days where applicable). */
export const programmePhases = [
  'Leadership Orientation',
  'HR & Culture Orientation',
  'Domain Foundation',
  'Business Capability Development / Soft Skills',
  'Technical Foundation',
  'Business Analyst Specialization',
  'Advanced Technical Specialization',
  'AI & ML',
  'SolidWorks',
  'Programme Closure / Felicitation',
  'Buffer / Extension',
]

// ───────────────────────── derived (do not edit below) ─────────────────────────

function isoAddDays(iso, n) {
  const [y, m, d] = iso.split('-').map(Number)
  const dt = new Date(y, m - 1, d + n)
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`
}
function weekday(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).getDay()
}

export const stageForDay = (day) => journeyStages.find((s) => day >= s.from && day <= s.to) || journeyStages[journeyStages.length - 1]

/** All 90 programme days in the shape the UI consumes. */
export const journeyDays = Array.from({ length: PROGRAM_TOTAL_DAYS }, (_, i) => {
  const day = i + 1
  const date = isoAddDays(PROGRAM_START_DATE, i)
  const stage = stageForDay(day).id
  const wd = weekday(date)
  const base = { day, date, stage, speakers: [], prep: [], contentPending: false }

  const session = programmeSessions[date]
  if (session) return { ...base, ...session }

  const holiday = holidays[date]
  if (holiday)
    return { ...base, type: 'holiday', shortTitle: holiday.name, fullTitle: holiday.name, category: 'Holiday', description: holiday.description }

  if (wd === 0 || wd === 6)
    return {
      ...base,
      type: 'weekend',
      shortTitle: 'Weekend',
      fullTitle: 'Weekend',
      category: 'Weekend / Off',
      description:
        'Saturdays and Sundays are normally off. If a specific programme activity is scheduled, it will be communicated in advance.',
    }

  return {
    ...base,
    type: 'session',
    contentPending: true,
    shortTitle: 'Details soon',
    fullTitle: 'Programme details to be confirmed',
    category: 'To be confirmed',
    description: 'Programme details for this day will be updated soon by the Training Team.',
  }
})
