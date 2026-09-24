import { Gauge, BrainCircuit, Leaf, BatteryCharging, PlugZap } from 'lucide-react'

export const company = {
  name: 'Esyasoft',
  tagline: 'Solutions for a Smart and Connected World',
  mission: 'Leading the Global Energy Transition',
}

/** Business verticals — Learn & Work › Understand the business */
export const verticals = [
  {
    id: 'smart-utility',
    title: 'Smart Utility Solutions',
    icon: Gauge,
    description: 'Smart metering, AMI, IoT connectivity, utility data platforms and digital utility operations.',
    tags: ['Smart Metering', 'AMI', 'IoT', 'MDMS'],
  },
  {
    id: 'software-ai',
    title: 'Software, Analytics & AI',
    icon: BrainCircuit,
    description: 'Software platforms, analytics, AI, digital twins, forecasting and operational intelligence.',
    tags: ['Analytics', 'AI', 'Digital Twins', 'Forecasting'],
  },
  {
    id: 'eaas',
    title: 'Energy as a Service',
    icon: Leaf,
    description: 'Energy optimization, renewable-energy access, demand flexibility and managed energy solutions.',
    tags: ['Optimization', 'Renewables', 'Flexibility'],
  },
  {
    id: 'bess',
    title: 'Battery Energy Storage Systems (BESS)',
    icon: BatteryCharging,
    description: 'Storage supporting renewable integration, grid stability, peak management and energy resilience.',
    tags: ['Grid Stability', 'Peak Management', 'Resilience'],
  },
  {
    id: 'e-mobility',
    title: 'E-Mobility',
    icon: PlugZap,
    description: 'EV charging infrastructure, charge-point management, fleet electrification and connected mobility.',
    tags: ['EV Charging', 'CPMS', 'Fleet'],
  },
]

/** Impact strip — edit values here. Set `show: false` to hide the strip. */
export const impact = {
  show: true,
  stats: [
    { value: '50M+', label: 'Connected Endpoints' },
    { value: '10+', label: 'Countries' },
    { value: '40+', label: 'Utilities Served' },
  ],
}

/** Graduate learning journey (Learn & Work). */
export const learningJourney = [
  { id: 'leadership', label: 'Leadership', detail: 'Direction, vision and expectations' },
  { id: 'culture', label: 'Culture', detail: 'People, values and ways of working' },
  { id: 'domain', label: 'Domain', detail: 'Utilities, energy and e-mobility' },
  { id: 'business', label: 'Business Skills', detail: 'Delivery, Agile and soft skills' },
  { id: 'technical', label: 'Technical Foundation', detail: 'Platforms, data and engineering' },
  { id: 'specialization', label: 'Specialization', detail: 'Role-specific depth' },
  { id: 'deployment', label: 'Deployment', detail: 'Team and role alignment' },
]

/** Specialization tracks named in the programme phases. */
export const specializationTracks = ['Business Analyst', 'Advanced Technical', 'AI & ML', 'SolidWorks']
