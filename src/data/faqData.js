/**
 * FAQ content — also powers the Ask HR Assistant.
 * `keywords` improve matching for natural-language questions.
 */
export const faqCategories = ['Daily schedule', 'Attendance & leave', 'Campus life', 'Benefits & support', 'Programme']

export const faqs = [
  {
    id: 'start-time',
    category: 'Daily schedule',
    q: 'What time do sessions start?',
    a: 'Sessions start at 9:30 AM, Monday to Friday.',
    keywords: ['start', 'begin', 'time', 'morning', 'session', 'reach', 'report', 'when'],
  },
  {
    id: 'end-time',
    category: 'Daily schedule',
    q: 'When does the day finish?',
    a: 'The finishing time depends on the session and content planned for that day. The Training Team will share the plan.',
    keywords: ['finish', 'end', 'over', 'close', 'leave', 'evening', 'done'],
  },
  {
    id: 'breaks',
    category: 'Daily schedule',
    q: 'How many breaks are there?',
    a: 'There are two tea breaks of approximately 20 minutes each, and one lunch break of approximately 1 hour.',
    keywords: ['break', 'breaks', 'tea', 'lunch', 'coffee', 'rest', 'food'],
  },
  {
    id: 'weekends',
    category: 'Daily schedule',
    q: 'Are weekends off?',
    a: 'Working days are Monday to Friday. Saturday and Sunday are normally off unless a specific programme activity is communicated.',
    keywords: ['weekend', 'weekends', 'saturday', 'sunday', 'off', 'days'],
  },
  {
    id: 'leave',
    category: 'Attendance & leave',
    q: 'How do I apply for leave?',
    a: 'Leave is applied for and tracked through Zoho. If you are unsure about the process, reach out to HR.',
    keywords: ['leave', 'apply', 'absence', 'sick', 'vacation', 'time', 'off', 'request'],
  },
  {
    id: 'attendance',
    category: 'Attendance & leave',
    q: 'Where do I manage attendance?',
    a: 'Attendance is managed through Zoho, along with leave and holiday-related processes.',
    keywords: ['attendance', 'check', 'mark', 'present', 'zoho', 'manage'],
  },
  {
    id: 'holidays',
    category: 'Attendance & leave',
    q: 'Where can I see the holiday list?',
    a: 'Holiday-related information is available in Zoho.',
    keywords: ['holiday', 'holidays', 'list', 'festival', 'calendar'],
  },
  {
    id: 'zoho-profile',
    category: 'Attendance & leave',
    q: 'What do I need to complete in Zoho?',
    a: 'From Day 1 you receive a Zoho onboarding link. Complete your personal details, bank details, university/degree information, certificates, emergency contacts, address information and any other requested profile information.',
    keywords: ['zoho', 'profile', 'onboarding', 'bank', 'documents', 'certificates', 'details', 'complete'],
  },
  {
    id: 'dress',
    category: 'Campus life',
    q: 'What should I wear?',
    a: 'On Days 1–2, wear the official Esyasoft T-shirt supplied in your welcome kit. After orientation, the dress code is business casual.',
    keywords: ['wear', 'dress', 'clothes', 'code', 'tshirt', 't-shirt', 'formal', 'casual', 'outfit'],
  },
  {
    id: 'leave-building',
    category: 'Campus life',
    q: 'Can I leave the building?',
    a: 'Yes. Follow the required sign-out process when leaving the building, and return before 10:00 PM according to programme/campus instructions.',
    keywords: ['leave', 'building', 'go', 'out', 'outside', 'sign', 'exit', 'curfew', 'return', 'night', '10'],
  },
  {
    id: 'overnight',
    category: 'Campus life',
    q: 'What if I stay outside overnight?',
    a: 'If you plan to stay outside overnight, inform your designated manager as early as possible.',
    keywords: ['overnight', 'stay', 'outside', 'night', 'away', 'sleep', 'friend', 'relative', 'home'],
  },
  {
    id: 'accommodation',
    category: 'Campus life',
    q: 'Where is the accommodation?',
    a: 'Training and residential accommodation are within the same GCC campus, so there is no daily commute between where you stay and where you train.',
    keywords: ['accommodation', 'room', 'stay', 'hostel', 'where', 'live', 'commute', 'residence'],
  },
  {
    id: 'alcohol',
    category: 'Campus life',
    q: 'Is alcohol allowed on campus?',
    a: 'No. Alcohol is not permitted within the campus.',
    keywords: ['alcohol', 'drink', 'drinking', 'beer', 'liquor'],
  },
  {
    id: 'laptop',
    category: 'Benefits & support',
    q: 'Who handles laptop issues?',
    a: 'Contact IT & Laptop support for any issues with your company laptop, accounts or access. See the Support Directory for details.',
    keywords: ['laptop', 'computer', 'it', 'issue', 'problem', 'access', 'password', 'contact', 'broken'],
  },
  {
    id: 'salary',
    category: 'Benefits & support',
    q: 'When is salary paid?',
    a: 'Salary is generally credited on the last working day of the month, as per the programme information shared.',
    keywords: ['salary', 'pay', 'paid', 'payment', 'credited', 'money', 'stipend', 'payroll'],
  },
  {
    id: 'transport',
    category: 'Benefits & support',
    q: 'Is transport available on weekends?',
    a: 'Transport may be provided for visits to Mangaluru city, according to programme arrangements.',
    keywords: ['transport', 'bus', 'city', 'mangaluru', 'mangalore', 'travel', 'weekend', 'shuttle'],
  },
  {
    id: 'team',
    category: 'Programme',
    q: 'Which team will I join?',
    a: 'Everyone joins as a Graduate Engineer Trainee. Final role/team alignment depends on programme progression and organizational requirements — it has not been assigned yet.',
    keywords: ['team', 'department', 'role', 'assigned', 'project', 'join', 'posting'],
  },
  {
    id: 'after-30',
    category: 'Programme',
    q: 'What happens after the first 30 days?',
    a: 'The Graduate Programme continues beyond 30 days — through the technical foundation, specialization and eventually team/role deployment.',
    keywords: ['after', '30', 'next', 'later', 'continue', 'specialization', 'programme'],
  },
]

/** Suggested prompts shown in the Ask HR Assistant. */
export const suggestedPrompts = [
  'How do I apply for leave?',
  'What should I wear?',
  'When is salary paid?',
  'Who do I contact about my laptop?',
  'What if I stay outside overnight?',
]
