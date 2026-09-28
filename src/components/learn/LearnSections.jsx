import {
  Code2, BarChart3, BrainCircuit, ClipboardList, Zap, Cog, KanbanSquare, BadgeCheck, Info,
} from 'lucide-react'
import { verticals, impact, learningJourney, specializationTracks, company } from '../../data/companyData'
import { technologyCategories, technologyLayers } from '../../data/technologyData'
import { IconTile } from '../ui/primitives'
import imgSmartUtility from '../../assets/images/vertical-smart-utility.jpg'
import imgSoftwareAi from '../../assets/images/vertical-software-ai.jpg'
import imgEaas from '../../assets/images/vertical-eaas.jpg'
import imgBess from '../../assets/images/vertical-bess.jpg'
import imgEMobility from '../../assets/images/vertical-e-mobility.jpg'
/* ─────────────────────────── Business verticals ─────────────────────────── */
const verticalImages = {
  'smart-utility': imgSmartUtility,
  'software-ai': imgSoftwareAi,
  eaas: imgEaas,
  bess: imgBess,
  'e-mobility': imgEMobility,
}

export function VerticalCard({ vertical, index, large = false }) {
  const Icon = vertical.icon
  return (
    <article className="group card card-hover flex h-full flex-col overflow-hidden">
      <div className={`relative overflow-hidden bg-esy-border ${large ? 'aspect-[16/7]' : 'aspect-[16/9]'}`}>
        <img
          src={verticalImages[vertical.id]}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-esy-dark/40 via-transparent to-transparent" />
        <span className="absolute right-4 top-4 rounded-full bg-esy-dark/60 px-2.5 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className={`flex flex-1 flex-col px-6 pb-6 ${large ? 'sm:px-7 sm:pb-7' : ''}`}>
        <span className="relative -mt-6 flex size-12 items-center justify-center rounded-xl bg-esy-green text-white shadow-card ring-4 ring-white">
          <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-base font-bold uppercase tracking-wide text-esy-dark">{vertical.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-esy-text">{vertical.description}</p>
      </div>
    </article>
  )
}
export function Verticals() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {verticals.map((v, i) => (
        <div key={v.id} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
          <VerticalCard vertical={v} index={i} large={i < 2} />
        </div>
      ))}
    </div>
  )
}

export function ImpactStrip() {
  if (!impact.show) return null
  return (
    <div className="relative mt-5 overflow-hidden rounded-2xl bg-esy-dark px-6 py-6 sm:px-8">
      <div className="grid-motif pointer-events-none absolute inset-0" />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xs text-sm font-medium text-white/70">
          <span className="block text-base font-semibold text-white">{company.mission}</span>
          {company.tagline}
        </p>
        <dl className="grid grid-cols-3 gap-4 md:gap-12">
          {impact.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-xs text-white/60">{s.label}</dt>
              <dd className="text-2xl font-extrabold tabular-nums text-esy-green-accent sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}

/* ─────────────────────────── Technology landscape ─────────────────────────── */
export function TechnologyCard({ category, emphasis = false }) {
  const Icon = category.icon
  return (
    <article
      className={`group flex h-full flex-col rounded-2xl border p-5 transition duration-200 ${
        emphasis
          ? 'border-esy-green/30 bg-esy-green-pale hover:border-esy-green/60'
          : 'border-esy-border bg-white hover:border-esy-green/30 hover:shadow-lift'
      }`}
    >
      <div className="mb-4 flex items-center gap-3">
        <IconTile icon={Icon} tone={emphasis ? 'solid' : 'green'} size="sm" />
        <h4 className="text-[13px] font-bold uppercase tracking-[0.08em] text-esy-dark">{category.title}</h4>
        <span className="ml-auto text-xs font-medium tabular-nums text-esy-muted">{category.items.length}</span>
      </div>
      <ul className="flex flex-wrap gap-1.5">
        {category.items.map((item) => (
          <li
            key={item}
            className={`rounded-lg border px-2.5 py-1.5 text-[13px] font-medium transition ${
              emphasis
                ? 'border-esy-green-light bg-white text-esy-green-dark'
                : 'border-esy-border bg-esy-background/60 text-esy-charcoal group-hover:border-esy-green-light'
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </article>
  )
}

export function TechnologyLandscape() {
  const total = technologyCategories.reduce((n, c) => n + c.items.length, 0)
  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-esy-border bg-esy-background/60 px-5 py-3.5 sm:px-6">
        <p className="text-sm font-medium text-esy-charcoal">
          <span className="font-bold text-esy-dark tabular-nums">{total}</span> technologies across{' '}
          <span className="font-bold text-esy-dark tabular-nums">{technologyCategories.length}</span> capability areas
        </p>
        <p className="text-xs text-esy-muted">From energy applications down to observability</p>
      </div>
      <div className="divide-y divide-esy-border">
        {technologyLayers.map((layer) => {
          const cats = technologyCategories.filter((c) => c.layer === layer.id)
          return (
            <div key={layer.id} className="grid gap-4 p-5 sm:p-6 lg:grid-cols-[180px_1fr] lg:gap-6">
              <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:justify-center lg:border-r lg:border-esy-border lg:pr-6">
                <span className="h-5 w-1 rounded-full bg-esy-green lg:h-1 lg:w-8" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-esy-charcoal">{layer.label}</p>
              </div>
              <div
                className={`grid gap-3 ${
                  cats.length >= 4 ? 'sm:grid-cols-2 xl:grid-cols-4' : cats.length === 3 ? 'md:grid-cols-3' : cats.length === 2 ? 'md:grid-cols-[1.6fr_1fr]' : ''
                }`}
              >
                {cats.map((c) => (
                  <TechnologyCard key={c.id} category={c} emphasis={c.id === 'energy-apps'} />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ─────────────────────────── Learning journey ─────────────────────────── */
export function LearningJourney() {
  return (
    <div className="card p-6 sm:p-8">
      <ol className="relative grid gap-6 md:grid-cols-7 md:gap-3">
        <span
          className="absolute left-[15px] top-2 bottom-2 w-px bg-esy-border md:left-4 md:right-4 md:top-[15px] md:bottom-auto md:h-px md:w-auto"
          aria-hidden="true"
        />
        {learningJourney.map((step, i) => {
          const isSpec = step.id === 'specialization'
          const early = i < 5
          return (
            <li key={step.id} className="relative flex gap-4 md:flex-col md:gap-3">
              <span
                className={`relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  early ? 'bg-esy-green text-white' : 'border border-esy-border bg-white text-esy-charcoal'
                }`}
              >
                {i + 1}
              </span>
              <div>
                <p className="text-[15px] font-semibold text-esy-dark">{step.label}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-esy-muted">{step.detail}</p>
                {isSpec && (
                  <ul className="mt-2 flex flex-wrap gap-1">
                    {specializationTracks.map((t) => (
                      <li key={t} className="rounded bg-esy-background px-1.5 py-0.5 text-[10px] font-medium text-esy-charcoal">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          )
        })}
      </ol>
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-esy-border bg-esy-background/60 p-5 sm:flex-row sm:items-center">
        <IconTile icon={BadgeCheck} tone="solid" />
        <div className="grid flex-1 gap-3 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-esy-muted">Your current role</p>
            <p className="mt-0.5 text-[15px] font-semibold text-esy-dark">Graduate Engineer Trainee</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-esy-muted">Team / department</p>
            <p className="mt-0.5 text-[15px] font-semibold text-esy-dark">Not yet assigned</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────── Career paths ─────────────────────────── */
const paths = [
  { title: 'Software Engineering', icon: Code2 },
  { title: 'Data & Analytics', icon: BarChart3 },
  { title: 'AI / ML', icon: BrainCircuit },
  { title: 'Business Analysis', icon: ClipboardList },
  { title: 'Energy Technology', icon: Zap },
  { title: 'Engineering / Product', icon: Cog },
  { title: 'Project Delivery', icon: KanbanSquare },
]

export function CareerPaths() {
  return (
    <div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {paths.map((p) => (
          <li
            key={p.title}
            className="group card flex flex-col items-start gap-4 p-4 transition hover:border-esy-green/40 hover:shadow-lift"
          >
            <IconTile icon={p.icon} tone="green" size="sm" />
            <p className="text-sm font-semibold leading-snug text-esy-dark">{p.title}</p>
          </li>
        ))}
      </ul>
      <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-esy-green-light bg-esy-green-pale px-4 py-3 text-sm text-esy-green-dark">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        Final role/team alignment depends on programme progression and organizational requirements.
      </p>
    </div>
  )
}
