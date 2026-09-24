/** Home › Getting Started checklist. Stored locally by `id` — keep ids stable. */
export const onboardingTasks = [
  { id: 'zoho-profile', label: 'Complete Zoho profile', detail: 'Use the onboarding link shared on Day 1' },
  { id: 'personal', label: 'Personal details', detail: 'Name, date of birth and ID information' },
  { id: 'bank', label: 'Bank details', detail: 'Account used for salary credit' },
  { id: 'education', label: 'Degree / certificates', detail: 'University, degree and certificates' },
  { id: 'emergency', label: 'Emergency contacts', detail: 'At least one reachable contact' },
  { id: 'address', label: 'Address information', detail: 'Permanent and current address' },
  { id: 'guidelines', label: 'Review workplace guidelines', detail: 'Schedule, dress code and campus conduct', to: '/life#guidelines' },
  { id: 'attendance', label: 'Review attendance / leave process', detail: 'Handled through Zoho', to: '/resources#zoho' },
]

/** Professional check-ins (Resources › Progress & Check-Ins). */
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
    id: 'day-15',
    title: 'Day 15 Check-In',
    dueDay: 15,
    prompts: [
      'Which domain topics are clearest, and which need revisiting?',
      'Who in your network have you connected with?',
      'What would help you learn more effectively?',
    ],
  },
  {
    id: 'day-30',
    title: 'Day 30 Reflection',
    dueDay: 30,
    prompts: [
      'What are your three biggest learnings from the first month?',
      'Which areas would you like to explore during specialization?',
      'What goals will you set for the next phase?',
    ],
  },
]
