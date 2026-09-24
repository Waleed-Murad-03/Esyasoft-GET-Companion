import { CheckCircle2, CircleDot, Circle, Coffee, PartyPopper, Sparkles, CircleDashed } from 'lucide-react'

/** Visual language for each day status — shared by tiles, legend, drawer and strip. */
export const STATUS_META = {
  completed: { label: 'Completed', icon: CheckCircle2, swatch: 'bg-esy-green-light border-esy-green-light' },
  today: { label: 'Today', icon: CircleDot, swatch: 'bg-esy-green border-esy-green' },
  upcoming: { label: 'Upcoming', icon: Circle, swatch: 'bg-white border-esy-border' },
  pending: { label: 'Not marked complete', icon: CircleDashed, swatch: 'bg-white border-dashed border-esy-muted' },
  weekend: { label: 'Weekend / Off', icon: Coffee, swatch: 'hatch bg-esy-background border-esy-border' },
  holiday: { label: 'Holiday', icon: PartyPopper, swatch: 'bg-esy-background border-dashed border-esy-charcoal/40' },
}

export const SPECIAL_META = { label: 'Special Event', icon: Sparkles, swatch: 'bg-esy-dark border-esy-dark' }

export const LEGEND = ['completed', 'today', 'upcoming', 'weekend', 'holiday']
