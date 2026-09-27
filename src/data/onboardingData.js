/**
 * Onboarding content — the single source for everything about joining.
 * Checklist completion is stored locally by `id`: keep ids stable.
 */

/** Onboarding page sections, in order (used for the page stepper). */
export const onboardingSteps = [
  { id: 'before-you-join', label: 'Before you join' },
  { id: 'travel', label: 'Travel & arrival' },
  { id: 'day-one', label: 'Day 1' },
  { id: 'documents', label: 'Documents & profile' },
  { id: 'zoho', label: 'Zoho setup' },
  { id: 'essentials', label: 'Workplace essentials' },
  { id: 'ready', label: 'Ready to begin' },
]

export const beforeYouJoin = [
  {
    id: 'travel',
    title: 'Your travel is organised',
    text: 'Travel to the training campus is arranged as part of the programme. See Travel & arrival below.',
    to: '#travel',
  },
  {
    id: 'documents',
    title: 'Keep your details handy',
    text: 'You will complete your Zoho profile from Day 1 — bank details, degree information, certificates, emergency contacts and address.',
    to: '#documents',
  },
  {
    id: 'contacts',
    title: 'Know who to ask',
    text: 'Questions about reaching the Mangalore training centre go to the Travel & Logistics team.',
    to: '/resources#contacts',
  },
  {
    id: 'company',
    title: 'Get to know Esyasoft',
    text: 'Explore the business verticals, technology landscape and where Esyasoft operates.',
    to: '/learn',
  },
]

export const dayOne = [
  { id: 'kit', title: 'Welcome kit', text: 'Includes the official Esyasoft T-shirt you wear on Days 1–2.' },
  { id: 'orientation', title: 'Leadership orientation', text: 'Your programme begins with a welcome and leadership orientation. Day 2 is HR & Culture orientation.' },
  { id: 'zoho', title: 'Zoho onboarding link', text: 'You receive your Zoho onboarding link from Day 1 to set up your employee profile.' },
  { id: 'time', title: 'Sessions start at 9:30 AM', text: 'Monday to Friday. The finishing time depends on the day’s content.' },
]

/** Checklist groups shown on the Onboarding page. */
export const onboardingTaskGroups = [
  {
    id: 'documents',
    title: 'Documents & profile',
    description: 'Details you’ll provide through your Zoho onboarding link.',
    tasks: [
      { id: 'personal', label: 'Personal details' },
      { id: 'bank', label: 'Bank details', detail: 'Account used for salary credit' },
      { id: 'education', label: 'University / degree information' },
      { id: 'certificates', label: 'Certificates' },
      { id: 'emergency', label: 'Emergency contacts' },
      { id: 'address', label: 'Current / permanent address' },
      { id: 'hr-docs', label: 'Additional documents as requested by HR' },
    ],
  },
  {
    id: 'zoho',
    title: 'Zoho setup',
    description: 'Zoho is also where attendance, leave and holidays are handled.',
    tasks: [
      { id: 'zoho-profile', label: 'Initial employee-profile setup' },
      { id: 'attendance', label: 'Attendance setup & information' },
      { id: 'leave', label: 'Leave information' },
      { id: 'holidays', label: 'Holiday-related process' },
    ],
  },
]

export const onboardingTasks = onboardingTaskGroups.flatMap((g) => g.tasks)

/** Professional check-ins across the 90 days. */
export const checkIns = [
  {
    id: 'week-1',
    title: 'Week 1 Check-In',
    dueDay: 5,
    prompts: [
      'Is your Zoho onboarding complete?',
      'Do you have everything you need — laptop, access, accommodation?',
      'What has been most useful so far?',
    ],
  },
  {
    id: 'day-30',
    title: 'Day 30 Reflection',
    dueDay: 30,
    prompts: [
      'What are your three biggest learnings from the Foundation stage?',
      'Which domains would you like to explore further?',
      'What will you focus on during Development?',
    ],
  },
  {
    id: 'day-60',
    title: 'Day 60 Check-In',
    dueDay: 60,
    prompts: [
      'Which business or technical skills have grown the most?',
      'Where do you need more support?',
      'Which areas interest you for specialization?',
    ],
  },
  {
    id: 'day-90',
    title: 'Day 90 Reflection',
    dueDay: 90,
    prompts: [
      'How has your understanding of Esyasoft changed?',
      'What are you proudest of from your first 90 days?',
      'What goals will you set for the next phase?',
    ],
  },
]
