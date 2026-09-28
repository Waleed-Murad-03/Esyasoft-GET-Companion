import {
  Code2, BarChart3, BrainCircuit, ClipboardList, Zap, Cog, KanbanSquare, BadgeCheck, Info,
} from 'lucide-react'
import { verticals, learningJourney, specializationTracks } from '../../data/companyData'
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

export function VerticalCard({ vertical, index }) {
  const Icon = vertical.icon
  return (
    <article className="group card card-hover flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-esy-border">
        <img
          src={verticalImages[vertical.id]}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-esy-dark/40 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col px-5 pb-5">
        <span className="relative -mt-6 flex size-12 items-center justify-center rounded-xl bg-esy-green text-white shadow-card ring-4 ring-white">
          <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <h3 className="mt-4 text-sm font-bold uppercase leading-snug tracking-wide text-esy-dark">{vertical.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-esy-text">{vertical.description}</p>
      </div>
    </article>
  )
}
export function Verticals() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
      {verticals.map((v, i) => (
        <VerticalCard key={v.id} vertical={v} index={i} />
      ))}
    </div>
  )
}

/* ─────────────────────────── Technology landscape ─────────────────────────── */
export function TechnologyCard({ category, emphasis = false }) {
  const Icon = category.icon
  return (
    <article
      className={`group flex h-full flex-col rounded-2xl border px-4 py-3 transition duration-200 ${
        emphasis
          ? 'border-esy-green/30 bg-esy-green-pale hover:border-esy-green/60'
          : 'border-esy-border bg-white hover:border-esy-green/30 hover:shadow-lift'
      }`}
    >
      <div className="mb-2.5 flex items-center gap-3">
        <IconTile icon={Icon} tone={emphasis ? 'solid' : 'green'} size="sm" />
        <h4 className="text-[13px] font-bold uppercase tracking-[0.08em] text-esy-dark">{category.title}</h4>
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
  return (
    <div className="card overflow-hidden">
      <div className="divide-y divide-esy-border">
        {technologyLayers.map((layer) => {
          const cats = technologyCategories.filter((c) => c.layer === layer.id)
          return (
            <div key={layer.id} className="grid gap-3 px-5 py-2.5 sm:px-6 sm:py-3 lg:grid-cols-[140px_1fr] lg:gap-6">
              <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:justify-center lg:border-r lg:border-esy-border lg:pr-6">
                <span className="h-5 w-1 rounded-full bg-esy-green lg:h-1 lg:w-8" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-esy-charcoal">{layer.label}</p>
              </div>
              <div
                className={`grid gap-3 ${
                  cats.length >= 4 ? 'sm:grid-cols-2 xl:grid-cols-[1fr_0.8fr_1.2fr_1.6fr]' : cats.length === 3 ? 'md:grid-cols-[2fr_2fr_1fr]' : cats.length === 2 ? 'md:grid-cols-[3fr_1fr]' : ''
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
