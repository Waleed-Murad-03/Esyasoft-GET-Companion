import { HeartHandshake, GraduationCap, Laptop, Building, UserRoundCheck, Siren } from 'lucide-react'

/**
 * Support directory.
 * Actual contact details have NOT been provided. Fill in `email`, `phone`
 * or `channel` for each team — anything left `null` shows "To be configured".
 */
export const supportContacts = [
  {
    id: 'hr',
    title: 'HR & Onboarding',
    icon: HeartHandshake,
    helpsWith: ['Zoho onboarding & profile', 'Attendance, leave & holidays', 'Benefits & payroll queries'],
    email: null,
    phone: null,
    channel: null,
  },
  {
    id: 'training',
    title: 'Training / Programme',
    icon: GraduationCap,
    helpsWith: ['Session schedules & agendas', 'Learning materials', 'Programme activities'],
    email: null,
    phone: null,
    channel: null,
  },
  {
    id: 'it',
    title: 'IT & Laptop',
    icon: Laptop,
    helpsWith: ['Company laptop issues', 'Accounts & access', 'Network & software'],
    email: null,
    phone: null,
    channel: null,
  },
  {
    id: 'facility',
    title: 'Building / Facility Support',
    icon: Building,
    helpsWith: ['Accommodation & room issues', 'Cafeteria & common areas', 'Maintenance requests'],
    email: null,
    phone: null,
    channel: null,
  },
  {
    id: 'manager',
    title: 'Manager / Mentor',
    icon: UserRoundCheck,
    helpsWith: ['Day-to-day guidance', 'Overnight stay notifications', 'Learning & career questions'],
    email: null,
    phone: null,
    channel: null,
  },
  {
    id: 'emergency',
    title: 'Emergency Assistance',
    icon: Siren,
    emphasis: true,
    helpsWith: ['Medical or safety emergencies', 'Alert on-site staff immediately', 'India national emergency number: 112'],
    email: null,
    phone: null,
    channel: null,
  },
]
