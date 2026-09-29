import { Check, Link2Off } from 'lucide-react'

/** Section heading with eyebrow, title, optional description and right-side action. */
export function SectionHeader({ eyebrow, title, description, action, className = '', align = 'left' }) {
  return (
    <div
      className={`${eyebrow ? 'mb-8' : 'mb-4'} flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${
        align === 'center' ? 'md:flex-col md:items-center text-center' : ''
      } ${className}`}
    >
      <div className={align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2
          className={
            eyebrow
              ? 'text-2xl font-bold sm:text-[28px] sm:leading-tight'
              : 'text-[26px] font-bold leading-tight text-esy-green sm:text-[30px]'
          }
        >
          {title}
        </h2>
        {description && <p className="mt-2 text-[15px] leading-relaxed text-esy-text">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}

/** Circular progress ring. */
export function ProgressRing({ value = 0, size = 120, stroke = 10, dark = false, children }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c - (Math.min(Math.max(value, 0), 100) / 100) * c
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className={dark ? 'stroke-white/10' : 'stroke-esy-green-light'}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="stroke-esy-green transition-[stroke-dashoffset] duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div>
    </div>
  )
}

/** Thin horizontal progress bar. */
export function ProgressBar({ value, dark = false, className = '' }) {
  return (
    <div
      className={`h-1.5 w-full overflow-hidden rounded-full ${dark ? 'bg-white/10' : 'bg-esy-green-light/70'} ${className}`}
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full bg-esy-green transition-[width] duration-700 ease-out"
        style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
      />
    </div>
  )
}

/** Custom checkbox visual (used inside a <button> or <label>). */
export function CheckMark({ checked, size = 'md' }) {
  const dims = { sm: 'size-4 rounded-[5px] border', md: 'size-5 rounded-md border', lg: 'size-6 rounded-md border-2' }[size]
  const unchecked = size === 'lg' ? 'border-esy-green bg-white text-transparent' : 'border-esy-border bg-white text-transparent'
  return (
    <span
      className={`${dims} flex shrink-0 items-center justify-center transition ${checked ? 'border-esy-green bg-esy-green text-white' : unchecked}`}
      aria-hidden="true"
    >
      <Check className={{ sm: 'size-3', md: 'size-3.5', lg: 'size-4' }[size]} strokeWidth={3} />
    </span>
  )
}

/** Badge for links / contacts that are not configured yet. */
export function NotConfigured({ label = 'Link to be configured', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-dashed border-esy-border bg-esy-background px-2 py-0.5 text-[11px] font-medium text-esy-muted ${className}`}
    >
      <Link2Off className="size-3" aria-hidden="true" />
      {label}
    </span>
  )
}

/** Rounded icon tile. */
export function IconTile({ icon: Icon, tone = 'green', size = 'md', className = '' }) {
  const tones = {
    green: 'bg-esy-green-pale text-esy-green border border-esy-green-light',
    solid: 'bg-esy-green text-white',
    dark: 'bg-esy-dark text-esy-green-accent',
    light: 'bg-white/10 text-white border border-white/10',
    neutral: 'bg-esy-background text-esy-charcoal border border-esy-border',
  }
  const sizes = { sm: 'size-8 rounded-lg [&>svg]:size-4', md: 'size-10 rounded-xl [&>svg]:size-5', lg: 'size-12 rounded-xl [&>svg]:size-6' }
  return (
    <span className={`flex shrink-0 items-center justify-center ${tones[tone]} ${sizes[size]} ${className}`}>
      <Icon strokeWidth={1.75} aria-hidden="true" />
    </span>
  )
}
