import { useMemo, useState } from 'react'
import { ChevronDown, Search, X } from 'lucide-react'
import { faqs, faqCategories } from '../../data/faqData'
import { matchFaq } from '../../services/hrAssistant'

export default function FAQ() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [openId, setOpenId] = useState(faqs[0].id)

  const results = useMemo(() => {
    let list = faqs
    const q = query.trim().toLowerCase()
    if (q) {
      const text = list.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(q))
      const ranked = matchFaq(q).filter((r) => r.score >= 2).map((r) => r.faq)
      list = [...new Set([...text, ...ranked])]
    }
    if (category !== 'All') list = list.filter((f) => f.category === category)
    return list
  }, [query, category])

  return (
    <div className="card overflow-hidden">
      <div className="space-y-4 border-b border-esy-border p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-esy-muted" aria-hidden="true" />
          <label htmlFor="faq-search" className="sr-only">
            Search FAQ
          </label>
          <input
            id="faq-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions…"
            className="h-11 w-full rounded-xl border border-esy-border bg-esy-background/60 pl-10 pr-10 text-sm text-esy-dark placeholder:text-esy-muted focus:border-esy-green focus:bg-white focus:outline-none focus:ring-4 focus:ring-esy-green/10"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-lg text-esy-muted hover:bg-esy-background"
              aria-label="Clear search"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['All', ...faqCategories].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                category === c ? 'bg-esy-dark text-white' : 'border border-esy-border bg-white text-esy-charcoal hover:border-esy-green/40'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <ul className="max-h-[480px] divide-y divide-esy-border overflow-y-auto">
        {results.length === 0 && (
          <li className="px-5 py-10 text-center text-sm text-esy-muted">No matching questions. Try the Ask HR Assistant or contact HR.</li>
        )}
        {results.map((f) => {
          const open = openId === f.id
          return (
            <li key={f.id}>
              <button
                type="button"
                onClick={() => setOpenId(open ? null : f.id)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-esy-background/60"
              >
                <span className={`text-[15px] font-semibold ${open ? 'text-esy-green-dark' : 'text-esy-dark'}`}>{f.q}</span>
                <ChevronDown
                  className={`size-4 shrink-0 text-esy-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              <div className={`grid transition-all duration-200 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <p className="px-5 pb-4 text-sm leading-relaxed text-esy-text">
                    {f.a}
                    <span className="mt-2 block text-[11px] font-medium uppercase tracking-[0.12em] text-esy-muted">{f.category}</span>
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
