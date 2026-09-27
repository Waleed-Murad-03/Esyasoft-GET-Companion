import { useEffect, useMemo, useRef, useState } from 'react'
import { geoEquirectangular, geoPath, geoGraticule10 } from 'd3-geo'
import { feature } from 'topojson-client'
import land110 from 'world-atlas/land-110m.json'
import { MapPin, Building2, Globe2 } from 'lucide-react'
import { locations, locationRegions } from '../../data/locationsData'

/* Projection: simple equirectangular world in a 1000 × 500 coordinate space. */
const W = 1000
const H = 500
const projection = geoEquirectangular().scale(W / (2 * Math.PI)).translate([W / 2, H / 2])
const path = geoPath(projection)
const landPath = path(feature(land110, land110.objects.land))
const graticulePath = path(geoGraticule10())

const projected = locations.map((l) => {
  const [x, y] = projection([l.longitude, l.latitude])
  return { ...l, x, y }
})

const WORLD_BOUNDS = { x0: projection([-110, 0])[0], x1: projection([125, 0])[0], y0: projection([0, 64])[1], y1: projection([0, -16])[1] }

/** viewBox for a region, padded and expanded to the container aspect ratio. */
function viewBoxFor(regionId, aspect) {
  let b = WORLD_BOUNDS
  if (regionId !== 'all') {
    const pts = projected.filter((p) => p.region === regionId)
    const xs = pts.map((p) => p.x)
    const ys = pts.map((p) => p.y)
    const pad = 40
    b = { x0: Math.min(...xs) - pad, x1: Math.max(...xs) + pad, y0: Math.min(...ys) - pad, y1: Math.max(...ys) + pad }
  }
  let w = Math.max(b.x1 - b.x0, 110)
  let h = b.y1 - b.y0
  const cx = (b.x0 + b.x1) / 2
  const cy = (b.y0 + b.y1) / 2
  if (w / h > aspect) h = w / aspect
  else w = h * aspect
  return { x: cx - w / 2, y: cy - h / 2, w, h }
}

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

function useAnimatedViewBox(target) {
  const [vb, setVb] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    const start = performance.now()
    const a = from.current
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const dur = reduce ? 0 : 750
    let raf
    const tick = (now) => {
      const t = dur ? Math.min((now - start) / dur, 1) : 1
      const k = ease(t)
      const next = {
        x: a.x + (target.x - a.x) * k,
        y: a.y + (target.y - a.y) * k,
        w: a.w + (target.w - a.w) * k,
        h: a.h + (target.h - a.h) * k,
      }
      setVb(next)
      from.current = next
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target.x, target.y, target.w, target.h]) // eslint-disable-line react-hooks/exhaustive-deps
  return vb
}

export default function LocationsMap() {
  const wrapRef = useRef(null)
  const [aspect, setAspect] = useState(2.2)
  const [region, setRegion] = useState('all')
  const [activeId, setActiveId] = useState(null)
  const [hoverId, setHoverId] = useState(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setAspect(entry.contentRect.width < 640 ? 1.35 : 2.2))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const target = useMemo(() => viewBoxFor(region, aspect), [region, aspect])
  const vb = useAnimatedViewBox(target)
  const zoom = W / vb.w
  const dot = Math.max(4.2 / Math.sqrt(zoom), 1.6)

  const visible = region === 'all' ? projected : projected.filter((p) => p.region === region)
  const focus = projected.find((p) => p.id === (hoverId || activeId))
  const countries = new Set(locations.map((l) => l.country)).size

  const selectLocation = (loc) => {
    setActiveId(loc.id)
    if (region !== 'all' && loc.region !== region) setRegion(loc.region)
  }

  const grouped = locationRegions
    .filter((r) => r.id !== 'all')
    .map((r) => ({ ...r, items: projected.filter((p) => p.region === r.id) }))

  return (
    <div className="overflow-hidden rounded-3xl border border-esy-dark bg-esy-dark text-white shadow-lift">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 border-b border-white/10 px-5 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <p className="flex items-center gap-4 text-sm text-white/70">
          <span>
            <span className="text-xl font-extrabold tabular-nums text-esy-green-accent">{locations.length}</span> locations
          </span>
          <span className="h-5 w-px bg-white/15" aria-hidden="true" />
          <span>
            <span className="text-xl font-extrabold tabular-nums text-esy-green-accent">{countries}</span> countries
          </span>
        </p>
        <div role="tablist" aria-label="Filter by region" className="-mx-1 flex gap-1 overflow-x-auto px-1 [scrollbar-width:none]">
          {locationRegions.map((r) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={region === r.id}
              onClick={() => {
                setRegion(r.id)
                setActiveId(null)
              }}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                region === r.id ? 'bg-esy-green text-white' : 'text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* Map */}
        <div ref={wrapRef} className="relative w-full" style={{ aspectRatio: String(aspect) }}>
          <svg
            viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label="World map showing Esyasoft locations"
          >
            <defs>
              <pattern id="land-dots" width={dot * 2.2} height={dot * 2.2} patternUnits="userSpaceOnUse">
                <circle cx={dot * 1.1} cy={dot * 1.1} r={dot * 0.42} fill="rgba(255,255,255,0.34)" />
              </pattern>
              <radialGradient id="map-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#5D9A1B" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#5D9A1B" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path d={graticulePath} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={0.6 / zoom} />
            <path d={landPath} fill="url(#land-dots)" />
            {focus && <circle cx={focus.x} cy={focus.y} r={60 / Math.sqrt(zoom)} fill="url(#map-glow)" />}
          </svg>

          {/* Pins (HTML for accessibility and constant size) */}
          {visible.map((p) => {
            const left = ((p.x - vb.x) / vb.w) * 100
            const top = ((p.y - vb.y) / vb.h) * 100
            const isFocus = focus?.id === p.id
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => selectLocation(p)}
                onMouseEnter={() => setHoverId(p.id)}
                onMouseLeave={() => setHoverId(null)}
                onFocus={() => setHoverId(p.id)}
                onBlur={() => setHoverId(null)}
                className="group absolute -translate-x-1/2 -translate-y-1/2 p-1.5"
                style={{ left: `${left}%`, top: `${top}%`, zIndex: isFocus ? 20 : 10 }}
                aria-label={`${p.label}, ${p.city}, ${p.country}`}
              >
                <span className="relative flex size-3.5 items-center justify-center">
                  <span className="absolute inset-0 animate-ping rounded-full bg-esy-green/50 [animation-duration:2.6s]" aria-hidden="true" />
                  <span
                    className={`relative rounded-full border-2 border-white bg-esy-green transition-all ${isFocus ? 'size-4 shadow-glow' : 'size-3'}`}
                  />
                </span>
              </button>
            )
          })}

          {/* Focus card */}
          {focus && (
            <div
              className="pointer-events-none absolute z-30 w-max max-w-[220px] -translate-x-1/2 animate-fade-in rounded-xl bg-white px-3 py-2 text-esy-dark shadow-lift"
              style={{
                left: `${Math.min(Math.max(((focus.x - vb.x) / vb.w) * 100, 14), 86)}%`,
                top: `calc(${((focus.y - vb.y) / vb.h) * 100}% + 16px)`,
              }}
            >
              <p className="text-[13px] font-bold leading-tight">{focus.label}</p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-esy-muted">
                <MapPin className="size-3 text-esy-green" aria-hidden="true" />
                {focus.city}, {focus.country}
              </p>
            </div>
          )}
        </div>

        {/* List */}
        <div className="max-h-[460px] overflow-y-auto border-t border-white/10 p-4 lg:border-l lg:border-t-0">
          <ul className="space-y-4">
            {grouped
              .filter((g) => region === 'all' || g.id === region)
              .map((g) => (
                <li key={g.id}>
                  <p className="mb-1.5 flex items-center gap-2 px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
                    <Globe2 className="size-3" aria-hidden="true" /> {g.label}
                  </p>
                  <ul>
                    {g.items.map((p) => {
                      const isFocus = focus?.id === p.id
                      return (
                        <li key={p.id}>
                          <button
                            type="button"
                            onClick={() => selectLocation(p)}
                            onMouseEnter={() => setHoverId(p.id)}
                            onMouseLeave={() => setHoverId(null)}
                            className={`flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition ${
                              isFocus ? 'bg-white/10' : 'hover:bg-white/[0.06]'
                            }`}
                          >
                            <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${isFocus ? 'bg-esy-green text-white' : 'bg-white/[0.06] text-esy-green-accent'}`}>
                              <Building2 className="size-4" aria-hidden="true" />
                            </span>
                            <span className="min-w-0">
                              <span className="block truncate text-[13px] font-semibold text-white">{p.label}</span>
                              <span className="block text-xs text-white/50">
                                {p.city}, {p.country}
                              </span>
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
