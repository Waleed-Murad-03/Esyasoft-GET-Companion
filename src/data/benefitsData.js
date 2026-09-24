import { Wallet, HeartPulse, Users, PiggyBank, Bus, Laptop } from 'lucide-react'

/**
 * Benefits. Amounts, coverage and policy limits have NOT been provided
 * and are deliberately omitted — refer trainees to HR for details.
 */
export const benefits = [
  {
    id: 'salary',
    title: 'Salary',
    icon: Wallet,
    description: 'Generally credited on the last working day of the month, as per the programme information shared.',
  },
  {
    id: 'health',
    title: 'Health Insurance',
    icon: HeartPulse,
    description: 'Health insurance cover is part of your benefits. Contact HR for policy details.',
  },
  {
    id: 'parents',
    title: 'Parents Insurance',
    icon: Users,
    description: 'Insurance cover for parents is included. Contact HR for policy details.',
  },
  {
    id: 'nps',
    title: 'National Pension Scheme',
    icon: PiggyBank,
    description: 'NPS is available as a retirement-savings benefit. Contact HR for enrolment details.',
  },
  {
    id: 'transport',
    title: 'Weekend Transportation',
    icon: Bus,
    description: 'Transport may be provided for visits to Mangaluru city, according to programme arrangements.',
  },
  {
    id: 'laptop',
    title: 'Company Laptop',
    icon: Laptop,
    description: 'A company laptop is provided for work and training purposes.',
  },
]
