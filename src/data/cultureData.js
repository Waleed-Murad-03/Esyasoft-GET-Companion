import {
  Compass, Sprout, Handshake, Users, GraduationCap, UserRoundCheck, Briefcase, HeartHandshake, Building2,
  UsersRound, PartyPopper, MessageCircleQuestion, Mic2, Lightbulb,
} from 'lucide-react'

/** Values — edit wording freely. */
export const values = [
  { id: 'explore', title: 'Explore', icon: Compass, description: 'Encourage curiosity and discovery.' },
  { id: 'grow', title: 'Grow', icon: Sprout, description: 'Develop technical, professional and personal capability.' },
  { id: 'prosper', title: 'Prosper', icon: Handshake, description: 'Progress together through collaboration and shared success.' },
]

export const cultureThemes = [
  'People first',
  'Diverse backgrounds',
  'Mutual respect',
  'Equal opportunity',
  'Collaboration',
  'Continuous learning',
]

/** Roles only — names are intentionally not listed. */
export const network = [
  { id: 'cohort', title: 'GET Cohort', icon: Users, description: 'Your fellow Graduate Engineer Trainees — learn, build and grow together.' },
  { id: 'training', title: 'Training Team', icon: GraduationCap, description: 'Plans the programme, schedules sessions and shares agendas.' },
  { id: 'mentor', title: 'Mentor', icon: UserRoundCheck, description: 'Guides your learning and helps you navigate your early career.' },
  { id: 'manager', title: 'Manager', icon: Briefcase, description: 'Your point of contact for day-to-day direction and approvals.' },
  { id: 'hr', title: 'HR', icon: HeartHandshake, description: 'Onboarding, Zoho, attendance, leave and benefits.' },
  { id: 'leadership', title: 'Leadership', icon: Building2, description: 'Sets direction and connects you to the bigger picture.' },
]

export const networkingActivities = [
  { id: 'peer', title: 'Peer Networking', icon: UsersRound, description: 'Build relationships across your cohort and disciplines.' },
  { id: 'group', title: 'Group Activities', icon: PartyPopper, description: 'Team exercises and shared experiences beyond sessions.' },
  { id: 'mentor', title: 'Mentor Interaction', icon: MessageCircleQuestion, description: 'Ask questions, seek feedback and learn from experience.' },
  { id: 'leadership', title: 'Leadership Connect', icon: Mic2, description: 'Hear directly from leaders about direction and growth.' },
  { id: 'ideas', title: 'Idea Sharing', icon: Lightbulb, description: 'Bring fresh perspectives — new ideas are welcome.' },
]
