import { Briefcase, GraduationCap } from 'lucide-react'

/**
 * The guides offered by the navbar switcher.
 * `pages` lists the top-level routes each guide shows; any other page redirects to Home.
 */
export const GUIDES = [
  {
    id: 'get',
    label: 'GET Guide',
    short: 'GET',
    icon: GraduationCap,
    description: 'The full 90-day Graduate Engineer Trainee programme',
    pages: ['/', '/journey', '/onboarding', '/learn', '/life', '/resources'],
  },
  {
    id: 'employee',
    label: 'Employee Guide',
    short: 'Employee',
    icon: Briefcase,
    description: 'Onboarding, the business and resources',
    pages: ['/', '/onboarding', '/learn', '/resources'],
  },
]

export const DEFAULT_GUIDE = 'get'