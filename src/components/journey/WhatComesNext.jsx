import { ArrowRight, Flag } from 'lucide-react'
import { journeyStages, programmePhases } from '../../data/journeyData'

const path = ['Onboarding', ...journeyStages.map((s) => s.label), 'Team / Role Deployment']

export default function WhatComesNext() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-esy-dark p-6 text-white sm:p-10" aria-labelledby="next-title">
      <div className="grid-motif pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-esy-green/25 blur-3xl" />
      <div className="relative">
        <p className="eyebrow text-esy-green-accent!">The bigger picture</p>
        <h2 id="next-title" className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          Where your 90 days lead
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/70">
          Your first 90 days take you from onboarding through foundation, development and specialization. Final role/team
          alignment depends on programme progression and organizational requirements.
        </p>

        <ol className="mt-8 flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-0">
          {path.map((label, i) => {
            const last = i === path.length - 1
            const inWindow = i > 0 && !last
            return (
              <li key={label} className="flex items-center lg:flex-1">
                <div
                  className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 lg:h-full lg:flex-col lg:items-start lg:justify-between lg:gap-4 lg:py-4 ${
                    inWindow ? 'border-esy-green/50 bg-esy-green/15' : 'border-white/10 bg-white/[0.04]'
                  }`}
                >
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      inWindow ? 'bg-esy-green text-white' : 'bg-white/10 text-white/70'
                    }`}
                  >
                    {last ? <Flag className="size-3.5" /> : i + 1}
                  </span>
                  <span className={`text-sm font-semibold leading-snug ${inWindow ? 'text-white' : 'text-white/75'}`}>{label}</span>
                </div>
                {!last && <ArrowRight className="mx-1 hidden size-4 shrink-0 text-white/30 lg:block" aria-hidden="true" />}
              </li>
            )
          })}
        </ol>
        <p className="mt-4 flex items-center gap-2 text-xs text-white/50">
          <span className="size-2.5 rounded-full bg-esy-green" /> Your 90-day window
        </p>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">Graduate Programme phases</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {programmePhases.map((p, i) => (
              <li key={p} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/75">
                <span className="mr-1.5 tabular-nums text-white/35">{String(i + 1).padStart(2, '0')}</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
