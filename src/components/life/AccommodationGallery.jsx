import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { gallery, galleryGroups } from '../../data/accommodationData'

function Lightbox({ items, index, onClose, onIndex }) {
  const item = items[index]
  const closeRef = useRef(null)
  const prev = useCallback(() => onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex])
  const next = useCallback(() => onIndex((index + 1) % items.length), [index, items.length, onIndex])

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [])
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, prev, next])

  return (
    <div
      className="fixed inset-0 z-50 flex animate-fade-in flex-col bg-esy-dark/95 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} photo`}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6">
        <p className="text-sm">
          <span className="font-semibold">{item.title}</span>
          <span className="ml-3 text-white/50 tabular-nums">
            {index + 1} / {items.length}
          </span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex size-10 items-center justify-center rounded-xl bg-white/10 transition hover:bg-white/20"
          aria-label="Close"
        >
          <X className="size-5" />
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-20" onClick={onClose}>
        <img
          key={item.id}
          src={item.src}
          alt={`${item.title} — ${item.caption}`}
          className="max-h-[78vh] max-w-full animate-fade-in rounded-xl object-contain shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            prev()
          }}
          className="absolute left-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
          aria-label="Previous photo"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            next()
          }}
          className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
          aria-label="Next photo"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
      <p className="px-6 pb-6 text-center text-sm text-white/70">{item.caption}</p>
    </div>
  )
}

function Tile({ item, onOpen, className = '', featured = false }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative block w-full overflow-hidden rounded-2xl bg-esy-border text-left ${className}`}
      aria-label={`Open ${item.title} photo`}
    >
      <img
        src={item.src}
        alt={item.caption}
        loading="lazy"
        className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-esy-dark/80 via-esy-dark/10 to-transparent opacity-90 transition group-hover:opacity-100" />
      <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-lg bg-white/15 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
        <Expand className="size-4" aria-hidden="true" />
      </span>
      <div className={`absolute inset-x-0 bottom-0 ${featured ? 'p-6' : 'p-4'}`}>
        <p className={`font-semibold text-white ${featured ? 'text-xl' : 'text-[15px]'}`}>{item.title}</p>
        <p
          className={`mt-0.5 text-white/75 ${featured ? 'text-sm' : 'text-xs line-clamp-1 opacity-0 transition group-hover:opacity-100'}`}
        >
          {item.caption}
        </p>
      </div>
    </button>
  )
}

export default function AccommodationGallery() {
  const [group, setGroup] = useState('all')
  const [open, setOpen] = useState(null)

  const items = useMemo(() => (group === 'all' ? gallery : gallery.filter((g) => g.group === group)), [group])
  const featured = items.find((i) => i.featured) || items[0]
  const rest = items.filter((i) => i !== featured)

  return (
    <div>
      <div className="mb-5 inline-flex rounded-xl border border-esy-border bg-white p-1" role="tablist" aria-label="Filter photos">
        {galleryGroups.map((g) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            aria-selected={group === g.id}
            onClick={() => setGroup(g.id)}
            className={`rounded-lg px-4 py-1.5 text-sm font-medium transition ${
              group === g.id ? 'bg-esy-dark text-white' : 'text-esy-muted hover:text-esy-charcoal'
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-[repeat(2,200px)] lg:grid-rows-[repeat(2,230px)]" key={group}>
        <Tile
          item={featured}
          featured
          onOpen={() => setOpen(items.indexOf(featured))}
          className="col-span-2 aspect-[4/3] animate-fade-in md:row-span-2 md:aspect-auto"
        />
        {rest.slice(0, 4).map((item, i, arr) => (
          <Tile
            key={item.id}
            item={item}
            onOpen={() => setOpen(items.indexOf(item))}
            className={`aspect-[4/3] animate-fade-in md:aspect-auto ${
              arr.length === 3 && i === 2 ? 'col-span-2' : ''
            }`}
          />
        ))}
      </div>
      {rest.length > 4 && (
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {rest.slice(4).map((item) => (
            <Tile
              key={item.id}
              item={item}
              onOpen={() => setOpen(items.indexOf(item))}
              className="aspect-[4/3] animate-fade-in"
            />
          ))}
        </div>
      )}

      {open !== null && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </div>
  )
}
