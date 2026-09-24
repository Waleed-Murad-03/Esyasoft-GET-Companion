import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SendHorizontal, MessagesSquare, BookOpenText, LifeBuoy } from 'lucide-react'
import { askHR } from '../../services/hrAssistant'
import { suggestedPrompts } from '../../data/faqData'

const WELCOME = {
  role: 'assistant',
  text: 'Hi! I can answer common questions about your first 30 days — schedule, leave, dress code, campus life and more. Try one of the suggestions below.',
}

export default function HRAssistant() {
  const [messages, setMessages] = useState([WELCOME])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages, busy])

  async function send(text) {
    const q = text.trim()
    if (!q || busy) return
    setInput('')
    setMessages((m) => [...m, { role: 'user', text: q }])
    setBusy(true)
    try {
      const res = await askHR(q)
      setMessages((m) => [...m, { role: 'assistant', text: res.answer, source: res.source, related: res.related, matched: res.matched }])
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card flex h-[560px] flex-col overflow-hidden">
      <div className="flex items-center gap-3 border-b border-esy-border px-5 py-4">
        <span className="flex size-10 items-center justify-center rounded-xl bg-esy-green text-white">
          <MessagesSquare className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-bold">Ask HR Assistant</h3>
          <p className="truncate text-xs text-esy-muted">Answers from the GET Companion FAQ · not a live AI service</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto bg-esy-background/50 px-5 py-5" aria-live="polite">
        {messages.map((m, i) =>
          m.role === 'user' ? (
            <div key={i} className="flex justify-end">
              <p className="max-w-[85%] rounded-2xl rounded-br-md bg-esy-dark px-4 py-2.5 text-sm text-white">{m.text}</p>
            </div>
          ) : (
            <div key={i} className="flex max-w-[92%] flex-col gap-2">
              <div className="rounded-2xl rounded-bl-md border border-esy-border bg-white px-4 py-3 text-sm leading-relaxed text-esy-charcoal shadow-card">
                {m.text}
                {m.source && (
                  <p className="mt-2.5 flex items-center gap-1.5 border-t border-esy-border pt-2 text-[11px] text-esy-muted">
                    <BookOpenText className="size-3.5" aria-hidden="true" /> From FAQ: {m.source.q}
                  </p>
                )}
                {m.matched === false && (
                  <Link
                    to="/resources#support"
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-esy-green-dark hover:text-esy-green"
                  >
                    <LifeBuoy className="size-3.5" /> Open Support Directory
                  </Link>
                )}
              </div>
              {m.related?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[11px] text-esy-muted">Related:</span>
                  {m.related.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => send(r.q)}
                      className="rounded-full border border-esy-border bg-white px-2.5 py-0.5 text-[11px] font-medium text-esy-charcoal transition hover:border-esy-green/40 hover:text-esy-green-dark"
                    >
                      {r.q}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ),
        )}
        {busy && (
          <div className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-bl-md border border-esy-border bg-white py-3.5" aria-label="Assistant is typing">
            {[0, 1, 2].map((d) => (
              <span key={d} className="size-1.5 animate-bounce rounded-full bg-esy-green" style={{ animationDelay: `${d * 120}ms` }} />
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-esy-border bg-white px-4 pb-4 pt-3">
        <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
          {suggestedPrompts.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => send(p)}
              disabled={busy}
              className="shrink-0 rounded-full border border-esy-green-light bg-esy-green-pale px-3 py-1.5 text-xs font-medium text-esy-green-dark transition hover:border-esy-green/50 disabled:opacity-50"
            >
              {p}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            send(input)
          }}
          className="flex items-center gap-2"
        >
          <label htmlFor="hr-input" className="sr-only">
            Ask a question
          </label>
          <input
            id="hr-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about leave, schedule, dress code…"
            autoComplete="off"
            className="h-11 flex-1 rounded-xl border border-esy-border bg-esy-background/60 px-4 text-sm text-esy-dark placeholder:text-esy-muted focus:border-esy-green focus:bg-white focus:outline-none focus:ring-4 focus:ring-esy-green/10"
          />
          <button
            type="submit"
            disabled={!input.trim() || busy}
            className="flex size-11 items-center justify-center rounded-xl bg-esy-green text-white transition hover:bg-esy-green-hover disabled:bg-esy-border disabled:text-esy-muted"
            aria-label="Send"
          >
            <SendHorizontal className="size-4" />
          </button>
        </form>
      </div>
    </div>
  )
}
