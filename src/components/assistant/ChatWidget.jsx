import { useCallback, useEffect, useRef, useState } from 'react'
import { X, SendHorizontal, RotateCcw, Sparkles, PlugZap, AlertCircle } from 'lucide-react'
import voltImage from '../../assets/images/volt.png'
import { useProgress } from '../../context/progress'
import { OPEN_ASSISTANT_EVENT } from '../../lib/assistantEvents'
import { askAssistant, getAssistantStatus } from '../../services/assistantApi'

const SUGGESTIONS = [
  'What’s happening today?',
  'What should I wear on Day 1?',
  'How do I get to the GCC?',
  'When is salary credited?',
  'Who handles travel questions?',
]

/** Render plain-text answers, turning "- " lines into a list. */
function AnswerText({ text }) {
  const blocks = []
  let list = null
  text.split('\n').forEach((raw) => {
    const line = raw.replace(/\*\*/g, '').trimEnd()
    if (/^\s*[-•]\s+/.test(line)) {
      if (!list) {
        list = []
        blocks.push({ type: 'list', items: list })
      }
      list.push(line.replace(/^\s*[-•]\s+/, ''))
    } else {
      list = null
      if (line.trim()) blocks.push({ type: 'p', text: line })
    }
  })
  return (
    <div className="space-y-2">
      {blocks.map((b, i) =>
        b.type === 'list' ? (
          <ul key={i} className="space-y-1">
            {b.items.map((it, j) => (
              <li key={j} className="flex gap-2">
                <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-esy-green" aria-hidden="true" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p key={i}>{b.text}</p>
        ),
      )}
    </div>
  )
}

export default function ChatWidget() {
  const { today } = useProgress()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState(null)
  const [available, setAvailable] = useState(null) // null = unknown
  const scrollRef = useRef(null)
  const inputRef = useRef(null)
  const pendingPrompt = useRef(null)

  const send = useCallback(
    async (text) => {
      const q = text.trim()
      if (!q || busy) return
      setInput('')
      setNotice(null)
      const history = [...messages, { role: 'user', content: q }]
      setMessages(history)
      setBusy(true)
      // Out-of-scope turns are never sent back as context.
      const res = await askAssistant(history.filter((m) => !m.outOfScope), today.iso)
      setBusy(false)
      if (res.status === 'answer') setMessages((m) => [...m, { role: 'assistant', content: res.answer }])
      else if (res.status === 'unconfigured') setAvailable(false)
      else if (res.status === 'error') setNotice(res.message)
      else if (res.status === 'out_of_scope')
        // Intentionally no assistant reply — just drop the turn from future context.
        setMessages((m) => m.map((msg, i) => (i === m.length - 1 && msg.role === 'user' ? { ...msg, outOfScope: true } : msg)))
    },
    [busy, messages, today.iso],
  )

  // Open from anywhere (quick actions, Resources, etc.)
  useEffect(() => {
    const onOpen = (e) => {
      setOpen(true)
      if (e.detail?.prompt) pendingPrompt.current = e.detail.prompt
    }
    window.addEventListener(OPEN_ASSISTANT_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_ASSISTANT_EVENT, onOpen)
  }, [])

  useEffect(() => {
    if (!open) return
    if (available === null) getAssistantStatus().then(setAvailable)
    const t = setTimeout(() => inputRef.current?.focus(), 150)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, available])

  useEffect(() => {
    if (open && available && pendingPrompt.current) {
      const p = pendingPrompt.current
      pendingPrompt.current = null
      send(p)
    }
  }, [open, available, send])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy, notice])

  const clear = () => {
    setMessages([])
    setNotice(null)
    setInput('')
  }

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-4 z-40 flex items-center gap-2 rounded-full bg-esy-green p-2.5 text-white sm:py-3 sm:pl-3 sm:pr-4 shadow-glow transition hover:bg-esy-green-hover sm:bottom-6 sm:right-6 ${
          open ? 'max-sm:hidden' : ''
        }`}
        aria-expanded={open}
        aria-controls="assistant-panel"
        aria-label={open ? 'Close Volt' : 'Chat with Volt, the Esyasoft assistant'}
      >
        <span className={`relative flex size-9 items-center justify-center rounded-full ${open ? 'bg-white/15' : 'bg-white'}`}>
          {open ? <X className="size-4" /> : <img src={voltImage} alt="" className="size-8 object-contain" />}
        </span>
        <span className="hidden text-sm font-semibold sm:inline">{open ? 'Close' : 'Ask Volt'}</span>
      </button>

      {/* Panel */}
      {open && (
        <section
          id="assistant-panel"
          role="dialog"
          aria-label="Volt, the Esyasoft assistant"
          className="fixed inset-0 z-[45] flex animate-fade-up flex-col overflow-hidden bg-white sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[min(600px,calc(100vh-8rem))] sm:w-[400px] sm:rounded-3xl sm:border sm:border-esy-border sm:shadow-2xl"
        >
          {/* Header */}
          <header className="relative overflow-hidden bg-esy-dark px-5 pb-4 pt-[calc(1rem+env(safe-area-inset-top,0px))] text-white sm:pt-4">
            <div className="grid-motif pointer-events-none absolute inset-0" />
            <div className="relative flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-white">
                <img src={voltImage} alt="" className="size-9 object-contain" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-[15px] font-bold text-white">Volt</h2>
                <p className="flex items-center gap-1.5 text-xs text-white/60">
                  <span className={`size-1.5 rounded-full ${available === false ? 'bg-white/30' : 'bg-esy-green-accent'}`} />
                  Answers about Esyasoft & your GET programme
                </p>
              </div>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={clear}
                  className="flex size-9 items-center justify-center rounded-xl text-white/70 transition hover:bg-white/10 hover:text-white"
                  aria-label="Clear conversation"
                  title="Clear conversation"
                >
                  <RotateCcw className="size-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex size-9 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20"
                aria-label="Close Volt"
              >
                <X className="size-4" />
              </button>
            </div>
          </header>

          {/* Body */}
          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto bg-esy-background/60 px-4 py-5" aria-live="polite">
            {available === false ? (
              <div className="mx-auto mt-6 max-w-xs text-center">
                <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-white text-esy-muted shadow-card">
                  <PlugZap className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <p className="mt-4 text-[15px] font-semibold text-esy-dark">Volt isn’t available yet</p>
                <p className="mt-1 text-sm text-esy-text">
                  Volt hasn’t been set up on this server yet. Everything else in the GET Companion works as usual.
                </p>
              </div>
            ) : (
              <>
                {messages.length === 0 && (
                  <div className="rounded-2xl border border-esy-border bg-white p-4 text-sm leading-relaxed text-esy-charcoal shadow-card">
                    <p className="font-semibold text-esy-dark">Hi! I’m Volt, the Esyasoft robot.</p>
                    <p className="mt-1">
                      Ask me about your 90-day journey, onboarding, travel, the GCC, benefits or Esyasoft itself. I only answer
                      questions about Esyasoft and the GET programme.
                    </p>
                  </div>
                )}
                {messages.map((m, i) =>
                  m.role === 'user' ? (
                    <div key={i} className="flex justify-end">
                      <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-esy-dark px-4 py-2.5 text-sm text-white">{m.content}</p>
                    </div>
                  ) : (
                    <div key={i} className="flex gap-2.5">
                      <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-lg bg-esy-green text-white">
                        <Sparkles className="size-3.5" aria-hidden="true" />
                      </span>
                      <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-esy-border bg-white px-4 py-3 text-sm leading-relaxed text-esy-charcoal shadow-card">
                        <AnswerText text={m.content} />
                      </div>
                    </div>
                  ),
                )}
                {busy && (
                  <div className="flex gap-2.5" aria-label="Volt is typing">
                    <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-lg bg-esy-green text-white">
                      <Sparkles className="size-3.5" aria-hidden="true" />
                    </span>
                    <div className="flex items-center gap-1 rounded-2xl rounded-tl-md border border-esy-border bg-white px-4 py-3.5">
                      {[0, 1, 2].map((d) => (
                        <span key={d} className="size-1.5 animate-bounce rounded-full bg-esy-green" style={{ animationDelay: `${d * 120}ms` }} />
                      ))}
                    </div>
                  </div>
                )}
                {notice && (
                  <p className="flex items-start gap-2 rounded-xl border border-esy-border bg-white px-3 py-2 text-xs text-esy-text">
                    <AlertCircle className="mt-px size-3.5 shrink-0 text-esy-muted" aria-hidden="true" />
                    {notice}
                  </p>
                )}
              </>
            )}
          </div>

          {/* Composer */}
          {available !== false && (
            <div className="border-t border-esy-border bg-white px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] pt-3">
              {messages.length === 0 && (
                <div className="mb-2.5 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      disabled={busy}
                      className="shrink-0 rounded-full border border-esy-green-light bg-esy-green-pale px-3 py-1.5 text-xs font-medium text-esy-green-dark transition hover:border-esy-green/50 disabled:opacity-50"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  send(input)
                }}
                className="flex items-center gap-2"
              >
                <label htmlFor="assistant-input" className="sr-only">
                  Ask a question
                </label>
                <input
                  id="assistant-input"
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={600}
                  placeholder="Ask about your programme…"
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
          )}
        </section>
      )}
    </>
  )
}
