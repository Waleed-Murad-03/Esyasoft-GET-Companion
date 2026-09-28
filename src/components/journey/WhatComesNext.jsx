import { programmePhases } from '../../data/journeyData'

export default function WhatComesNext() {
  return (
    <section id="phases" className="relative scroll-mt-24 overflow-hidden rounded-3xl bg-esy-dark p-6 text-white sm:p-10" aria-labelledby="phases-title">
      <div className="grid-motif pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-esy-green/25 blur-3xl" />
      <div className="relative">
        <p id="phases-title" className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
          Graduate Programme phases
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {programmePhases.map((p, i) => (
            <li key={p} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/75">
              <span className="mr-1.5 tabular-nums text-white/35">{String(i + 1).padStart(2, '0')}</span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}