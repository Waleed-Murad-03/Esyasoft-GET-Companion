import { CheckCircle2, CircleDot, Circle, Coffee, PartyPopper, Sparkles, CircleDashed, Clock3 } from 'lucide-react'

/** Visual language for each day status — shared by tiles, legend and drawer. */
export const STATUS_META = {
  completed: { label: 'Completed', icon: CheckCircle2, swatch: 'bg-esy-green-pale border-esy-green-light' },
  today: { label: 'Today', icon: CircleDot, swatch: 'bg-esy-green border-esy-green' },
  upcoming: { label: 'Upcoming', icon: Circle, swatch: 'bg-white border-esy-border' },
  unmarked: { label: 'Not marked complete', icon: CircleDashed, swatch: 'bg-white border-dashed border-esy-muted' },
  weekend: { label: 'Weekend / Off', icon: Coffee, swatch: 'hatch bg-esy-background border-esy-border' },
  holiday: { label: 'Holiday', icon: PartyPopper, swatch: 'bg-esy-background border-dashed border-esy-charcoal/40' },
}

export const PENDING_META = { label: 'Details pending', icon: Clock3, swatch: 'bg-white border-dotted border-esy-green/60' }
export const SPECIAL_META = { label: 'Special event', icon: Sparkles, swatch: 'bg-esy-dark border-esy-dark' }

export const LEGEND = [
  { key: 'completed', ...STATUS_META.completed },
  { key: 'today', ...STATUS_META.today },
  { key: 'upcoming', ...STATUS_META.upcoming },
  { key: 'pending', ...PENDING_META },
  { key: 'weekend', ...STATUS_META.weekend },
  { key: 'holiday', ...STATUS_META.holiday },
  { key: 'special', ...SPECIAL_META },
]
