import { Link } from 'react-router-dom'
import {
  Home as HomeIcon, Route, Plane, Building2, BedDouble, Flag, ArrowRight, Gift, CalendarCheck2, CalendarX2, PartyPopper, Target, TrendingUp, Info, ArrowUpRight, Check,
} from 'lucide-react'
import { arrivalJourney, travelContactIds } from '../../data/travelData'
import { contacts } from '../../data/contacts'
import { externalLinks } from '../../data/links'
import { welcomeKitImage, welcomeKitItems, companyLaptop, laptopImage } from '../../data/accommodationData'
import { zohoDetails } from '../../data/onboardingData'
import { useProgress } from '../../context/progress'
import zohoLogo from '../../assets/images/zoho-logo.png'
import { CheckMark, IconTile } from '../ui/primitives'

/* ─────────────────────────── Travel & arrival ─────────────────────────── */
const journeyIcons = { home: HomeIcon, arranged: Route, arrival: Plane, gcc: Building2, stay: BedDouble, begin: Flag }

export function TravelArrival() {
  const travelContacts = contacts.filter((c) => travelContactIds.includes(c.id))
  return (
    <div className="space-y-5">
      {/* Visual journey */}
      <div className="relative overflow-hidden rounded-3xl bg-esy-dark p-6 text-white sm:p-8">
        <div className="grid-motif pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 size-72 rounded-full bg-esy-green/20 blur-3xl" />
        <p className="relative text-xs font-semibold uppercase tracking-[0.16em] text-esy-green-accent">Your journey to the GCC</p>
        <ol className="relative mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0">
          {arrivalJourney.map((step, i) => {
            const Icon = journeyIcons[step.id]
            const last = i === arrivalJourney.length - 1
            return (
              <li key={step.id} className="relative flex items-start gap-3 lg:flex-col lg:items-center lg:px-2 lg:text-center">
                {!last && (
                  <span
                    className="absolute left-[calc(50%+26px)] right-[calc(-50%+26px)] top-[22px] hidden border-t-2 border-dashed border-esy-green/50 lg:block"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`relative z-10 flex size-11 shrink-0 items-center justify-center rounded-full ${
                    last ? 'bg-esy-green text-white shadow-glow' : 'border border-white/15 bg-white/10 text-esy-green-accent'
                  }`}
                >
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="lg:mt-3">
                  <span className="block text-sm font-semibold text-white">{step.label}</span>
                  <span className="mt-0.5 block text-xs text-white/55">{step.detail}</span>
                  {step.mapUrl && (
                    <a
                      href={step.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-esy-green-accent hover:text-white hover:underline"
                    >
                      View on map <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                </span>
              </li>
            )
          })}
        </ol>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-esy-green-light bg-esy-green-pale p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2.5 text-sm text-esy-green-dark">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            Travel questions? Contact{' '}
            <strong>{travelContacts.map((c) => c.name).join(' or ')}</strong> from the Travel & Logistics team.
          </span>
        </p>
        <Link to="/resources#contacts" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-esy-green-dark hover:text-esy-green">
          Contacts <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  )
}

/* ─────────────────────────── Welcome kit & laptop ─────────────────────────── */
export function WelcomeKitAndLaptop() {
  return (
    <div className="grid gap-5 lg:grid-cols-[2.3fr_1fr]">
      {/* Welcome kit */}
      <div className="card grid overflow-hidden md:grid-cols-[1.15fr_1fr]">
        <div className="bg-white p-4 sm:p-6">
          <img src={welcomeKitImage} alt="The Esyasoft welcome kit" loading="lazy" className="mx-auto w-full rounded-xl" />
        </div>
        <div className="flex flex-col justify-center border-t border-esy-border bg-esy-background/50 p-6 md:border-l md:border-t-0">
          <div className="flex items-center gap-3">
            <IconTile icon={Gift} tone="solid" size="sm" />
            <h3 className="text-lg font-bold">Welcome kit</h3>
          </div>
          <ul className="mt-5 space-y-2.5">
            {welcomeKitItems.map((item) => (
              <li key={item.label} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full bg-esy-green text-white">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="text-sm text-esy-charcoal">
                  {item.label}
                  {item.note && (
                    <span className="ml-1.5 whitespace-nowrap rounded-full bg-esy-green-light px-1.5 py-0.5 text-[10px] font-semibold text-esy-green-dark">
                      {item.note}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Company laptop */}
      <div className="card flex flex-col overflow-hidden">
        <div className="flex flex-1 items-center justify-center bg-white p-4 sm:p-6">
          <img src={laptopImage} alt="Company laptop with the Esyasoft logo on screen" loading="lazy" className="mx-auto w-full max-w-[340px] mix-blend-multiply" />
        </div>
        <div className="border-t border-esy-border bg-esy-background/50 px-6 py-4 text-sm">
          <p className="font-medium text-esy-charcoal">{companyLaptop.text}</p>
          <a
            href={externalLinks.laptopPolicy}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 inline-flex items-center gap-1 font-semibold text-esy-green-dark underline-offset-2 hover:text-esy-green hover:underline"
          >
            Read the rules for using your laptop <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────── Zoho platform ─────────────────────────── */
export function ZohoPlatform() {
  const { tasks, toggleTask } = useProgress()
  const done = !!tasks[zohoDetails.id]
  return (
    <div className="grid gap-5">
      {/* Checklist on top; once ticked it collapses to a slim confirmation so no empty space is left. */}
      {done ? (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-esy-green-light bg-esy-green-pale px-5 py-3 text-sm text-esy-green-dark">
          <span className="flex items-center gap-2 font-semibold">
            <Check className="size-4" strokeWidth={3} aria-hidden="true" /> Your Zoho details are complete.
          </span>
          <button type="button" onClick={() => toggleTask(zohoDetails.id)} className="text-xs font-semibold underline underline-offset-2 hover:text-esy-green">
            Undo
          </button>
        </div>
      ) : (
        <div className="card p-6">
          <h3 className="text-lg font-bold">
            Complete your details in Zoho <span aria-hidden="true">⚠️</span>
          </h3>
          <p className="mt-1 text-sm text-esy-text">Provide these through your Zoho onboarding link:</p>
          <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {zohoDetails.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-esy-charcoal">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-esy-green" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <button
            type="button"
            role="checkbox"
            aria-checked={false}
            onClick={() => toggleTask(zohoDetails.id)}
            className="mt-6 flex w-full items-center gap-3 rounded-xl border-2 border-esy-green/40 bg-esy-green-pale/60 px-4 py-3.5 text-left text-[15px] font-semibold text-esy-dark transition hover:border-esy-green hover:bg-esy-green-pale"
          >
            <CheckMark checked={false} size="lg" />
            {zohoDetails.label}
          </button>
        </div>
      )}
      <ZohoPanel />
    </div>
  )
}

function ZohoPanel() {
  const uses = [
    { icon: CalendarCheck2, label: 'Attendance' },
    { icon: CalendarX2, label: 'Leave' },
    { icon: PartyPopper, label: 'Holidays' },
    { icon: Target, label: 'Goals' },
    { icon: TrendingUp, label: 'Performance' },
  ]
  return (
    <div className="relative overflow-hidden rounded-2xl bg-esy-dark p-6 text-white">
      <div className="grid-motif pointer-events-none absolute inset-0" />
      <div className="relative flex h-full flex-col">
        {/* The Zoho button floats top right; the text wraps beside it and continues below. */}
        <div className="flow-root">
          <a
            href={externalLinks.zoho}
            target="_blank"
            rel="noopener noreferrer"
            className="float-right mb-2 ml-4 flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-esy-dark transition hover:shadow-glow"
            aria-label="Open Zoho People (opens in a new tab)"
            title="Open Zoho People"
          >
            <img src={zohoLogo} alt="" className="size-12" />
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </a>
          <p className="text-[15px] leading-relaxed text-white/85">
            Zoho People is Esyasoft’s employee platform. Beyond onboarding, you use it every day to mark attendance, apply for leave and check the
            holiday calendar. It is also where you set your goals and skills, follow your performance reviews, raise travel requests and keep your
            documents.
          </p>
        </div>
        <ul className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
          {uses.map((u) => (
            <li
              key={u.label}
              className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-2 py-4 text-center lg:flex-row lg:justify-center lg:py-3"
            >
              <u.icon className="size-5 text-esy-green-accent" strokeWidth={1.75} aria-hidden="true" />
              <span className="text-xs font-semibold text-white">{u.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}