/**
 * YOUR FIRST 30 DAYS — calendar content.
 *
 * Editing guide
 * -------------
 * - One entry per calendar day, in order. Day numbers are derived from position.
 * - `short` is the 2–3 word label shown on the calendar tile.
 * - `confirmed: true` marks sessions whose title/speakers were officially shared.
 *   Days marked `confirmed: false` use safe, generic placeholder labels —
 *   replace them as the Training Team publishes the detailed agenda.
 * - `speakers` must only contain officially shared names. Leave empty if unknown.
 * - `type` controls the visual state: session | event | weekend | holiday
 * - `prep` items may link to an in-app page using { label, to }.
 *
 * NOTE: Day 1 is assumed to be Monday 7 Sep 2026 (two orientation days before the
 * first known training session on 9 Sep). Update the first dates if this differs.
 */

const WEEKEND = (date) => ({
  date,
  type: 'weekend',
  short: 'Weekend',
  title: 'Weekend',
  category: 'Weekend / Off',
  description:
    'Saturdays and Sundays are normally off. If a specific programme activity is scheduled, it will be communicated in advance.',
  speakers: [],
  prep: [],
  confirmed: true,
})

const GENERIC = (date, short, category, description, prep = []) => ({
  date,
  type: 'session',
  short,
  title: short,
  category,
  description,
  speakers: [],
  prep,
  confirmed: false,
})

export const CATEGORY_STYLES = {
  'Leadership Orientation': 'bg-esy-dark text-white',
  'HR & Culture Orientation': 'bg-esy-dark text-white',
  'Domain Foundation': 'bg-esy-green-light text-esy-green-dark',
  'Business Capability Development': 'bg-[#EEF0EA] text-esy-charcoal',
  'Technical Foundation': 'bg-esy-green-pale text-esy-green-dark border border-esy-green-light',
  'Programme Activity': 'bg-[#EEF0EA] text-esy-charcoal',
  'Self Learning': 'bg-white text-esy-charcoal border border-esy-border',
  Networking: 'bg-white text-esy-charcoal border border-esy-border',
  Reflection: 'bg-esy-dark text-white',
  'Weekend / Off': 'bg-white text-esy-muted border border-esy-border',
  Holiday: 'bg-white text-esy-muted border border-esy-border',
}

export const calendarDays = [
  // ───────────── Week 1 ─────────────
  {
    date: '2026-09-07',
    type: 'event',
    short: 'Leadership Orientation',
    title: 'Welcome & Leadership Orientation',
    category: 'Leadership Orientation',
    description:
      'Your first day at Esyasoft. Get welcomed into the Graduate Engineer Trainee Programme, receive your welcome kit and hear about the company’s direction and the role graduates play in it.',
    speakers: [],
    prep: [
      'Wear the official Esyasoft T-shirt from your welcome kit',
      'Carry your ID and joining documents',
      { label: 'Read about Esyasoft’s business verticals', to: '/learn#verticals' },
    ],
    confirmed: false,
  },
  {
    date: '2026-09-08',
    type: 'event',
    short: 'HR & Culture',
    title: 'HR & Culture Orientation',
    category: 'HR & Culture Orientation',
    description:
      'An introduction to Esyasoft’s people practices, culture and workplace guidelines. You will be guided through Zoho onboarding — profile, bank, education and emergency-contact details — and the attendance and leave process.',
    speakers: [],
    prep: [
      'Wear the official Esyasoft T-shirt from your welcome kit',
      'Keep bank details, degree certificates and emergency contacts ready',
      { label: 'Open the Getting Started checklist', to: '/#getting-started' },
    ],
    confirmed: false,
  },
  {
    date: '2026-09-09',
    type: 'session',
    short: 'Project Delivery',
    title: 'Project Delivery Excellence',
    category: 'Business Capability Development',
    description:
      'How Esyasoft plans, executes and delivers projects for its customers — delivery discipline, quality and the practices that make projects succeed.',
    speakers: ['Deependra', 'Sachin'],
    prep: ['Note down questions about how customer projects are run end-to-end'],
    confirmed: true,
  },
  {
    date: '2026-09-10',
    type: 'session',
    short: 'Smart Metering',
    title: 'Smart Meter & Data Acquisition',
    category: 'Domain Foundation',
    description:
      'An introduction to smart meters and how data is acquired from field devices and brought into utility systems.',
    speakers: ['Rohit Patki'],
    prep: [{ label: 'Review Smart Utility Solutions', to: '/learn#verticals' }],
    confirmed: true,
  },
  {
    date: '2026-09-11',
    type: 'session',
    short: 'MDMS & Data',
    title: 'MDMS & Data Intelligence',
    category: 'Domain Foundation',
    description:
      'Meter Data Management Systems (MDMS) and how utility data is processed, managed and turned into intelligence.',
    speakers: ['Amit Kulkarni', 'Pranav Kashyap'],
    prep: [{ label: 'See Energy Applications in the Technology Landscape', to: '/learn#technology' }],
    confirmed: true,
  },
  WEEKEND('2026-09-12'),
  WEEKEND('2026-09-13'),

  // ───────────── Week 2 ─────────────
  GENERIC(
    '2026-09-14',
    'Domain Learning',
    'Domain Foundation',
    'Domain learning continues. The detailed agenda for this day will be shared by the Training Team.',
    ['Revisit your notes from the smart metering and MDMS sessions'],
  ),
  {
    date: '2026-09-15',
    type: 'session',
    short: 'Meters Portfolio',
    title: 'Smart Meters Portfolio',
    category: 'Domain Foundation',
    description: 'An overview of the smart meter portfolio and how it fits into utility solutions.',
    speakers: ['Anupam Das'],
    prep: [],
    confirmed: true,
  },
  {
    date: '2026-09-16',
    type: 'session',
    short: 'POSH & Soft Skills',
    title: 'POSH & Soft Skills — Part 1',
    category: 'Business Capability Development',
    description:
      'Prevention of Sexual Harassment (POSH) awareness and the first part of the soft-skills track — building a respectful, professional workplace.',
    speakers: ['Vinol and Team'],
    prep: [{ label: 'Review culture & workplace guidelines', to: '/life#guidelines' }],
    confirmed: true,
  },
  GENERIC(
    '2026-09-17',
    'Self Learning',
    'Self Learning',
    'Time to consolidate what you have learned so far. The Training Team will share any specific assignments.',
    [{ label: 'Explore the Technology Landscape', to: '/learn#technology' }],
  ),
  {
    date: '2026-09-18',
    type: 'session',
    short: 'PM & Agile',
    title: 'Project Management & Agile Practices',
    category: 'Business Capability Development',
    description:
      'Project management fundamentals and Agile ways of working — planning, collaboration and iterative delivery.',
    speakers: ['Gopinath Arunachalam', 'Ankit Shrivastava'],
    prep: [],
    confirmed: true,
  },
  WEEKEND('2026-09-19'),
  WEEKEND('2026-09-20'),

  // ───────────── Week 3 ─────────────
  {
    date: '2026-09-21',
    type: 'session',
    short: 'BESS & Comms',
    title: 'BESS & Communication Tech',
    category: 'Domain Foundation',
    description:
      'Battery Energy Storage Systems (BESS) and the communication technologies that connect energy assets.',
    speakers: ['Alfred Manohar', 'Kassem Abdallah', 'Saurabh Kumar', 'Dushyant Singh'],
    prep: [
      { label: 'Read about BESS', to: '/learn#verticals' },
      { label: 'Complete your Day 15 Check-In', to: '/resources#check-ins' },
    ],
    confirmed: true,
  },
  {
    date: '2026-09-22',
    type: 'session',
    short: 'EV Charging',
    title: 'EV Charging & CPMS',
    category: 'Domain Foundation',
    description: 'EV charging infrastructure and Charge Point Management Systems (CPMS).',
    speakers: ['Ashwin Gautham', 'Kartik Kumar'],
    prep: [{ label: 'Read about E-Mobility', to: '/learn#verticals' }],
    confirmed: true,
  },
  {
    date: '2026-09-23',
    type: 'session',
    short: 'Gas Distribution',
    title: 'Gas Distribution Network',
    category: 'Domain Foundation',
    description: 'An introduction to gas distribution networks and how digital solutions support them.',
    speakers: ['Amit Golhani'],
    prep: [],
    confirmed: true,
  },
  GENERIC(
    '2026-09-24',
    'Business Skills',
    'Business Capability Development',
    'Business capability and professional-skills development. The detailed agenda will be shared by the Training Team.',
  ),
  GENERIC(
    '2026-09-25',
    'Networking',
    'Networking',
    'An opportunity to connect with your cohort and the wider team. Details will be shared by the Training Team.',
    [{ label: 'See Meet Your Network', to: '/life#network' }],
  ),
  WEEKEND('2026-09-26'),
  WEEKEND('2026-09-27'),

  // ───────────── Week 4 ─────────────
  GENERIC(
    '2026-09-28',
    'Technical Foundation',
    'Technical Foundation',
    'The start of the technical foundation track. The detailed agenda will be shared by the Training Team.',
    [{ label: 'Preview the Technology Landscape', to: '/learn#technology' }],
  ),
  GENERIC(
    '2026-09-29',
    'Technical Foundation',
    'Technical Foundation',
    'Technical foundation continues. The detailed agenda will be shared by the Training Team.',
  ),
  GENERIC(
    '2026-09-30',
    'Project Activity',
    'Programme Activity',
    'A hands-on project activity. Details and team formation will be shared by the Training Team.',
  ),
  GENERIC(
    '2026-10-01',
    'Technical Foundation',
    'Technical Foundation',
    'Technical foundation continues. The detailed agenda will be shared by the Training Team.',
  ),
  {
    date: '2026-10-02',
    type: 'holiday',
    short: 'Gandhi Jayanti',
    title: 'Gandhi Jayanti',
    category: 'Holiday',
    description: 'National holiday. Refer to the holiday calendar in Zoho for the official list of holidays.',
    speakers: [],
    prep: [],
    confirmed: true,
  },
  WEEKEND('2026-10-03'),
  WEEKEND('2026-10-04'),

  // ───────────── Week 5 ─────────────
  GENERIC(
    '2026-10-05',
    'Programme Activity',
    'Programme Activity',
    'A programme activity. Details will be shared by the Training Team.',
  ),
  {
    date: '2026-10-06',
    type: 'event',
    short: '30-Day Reflection',
    title: 'Day 30 Reflection',
    category: 'Reflection',
    description:
      'You have completed your first 30 days. Take stock of what you have learned, where you want to grow, and prepare for the next phase of the programme.',
    speakers: [],
    prep: [{ label: 'Complete your Day 30 Reflection', to: '/resources#check-ins' }],
    confirmed: false,
  },
].map((entry, i) => ({ ...entry, day: i + 1 }))

/** Weekly framing shown above each row of the journey. */
export const weekThemes = [
  { week: 1, theme: 'Orientation & Domain Foundation' },
  { week: 2, theme: 'Domain & Business Skills' },
  { week: 3, theme: 'Energy Domains' },
  { week: 4, theme: 'Technical Foundation' },
  { week: 5, theme: 'First-Month Wrap-up' },
]

/** Full Graduate Programme phases (the programme continues beyond 30 days). */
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

/** "What comes next?" — the path beyond the first month. */
export const whatComesNext = [
  { label: 'GET Onboarding', current: true },
  { label: 'Domain Foundation', current: true },
  { label: 'Business / Soft Skills', current: true },
  { label: 'Technical Foundation', current: true },
  { label: 'Specialization' },
  { label: 'Team / Role Deployment' },
  { label: 'Programme Completion' },
]
