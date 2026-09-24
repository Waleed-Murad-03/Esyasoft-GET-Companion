import { faqs } from '../data/faqData'

/**
 * Ask HR Assistant — answer service.
 *
 * This is a local, frontend-only matcher over the FAQ data. It is NOT an AI
 * service. To connect a real backend later, replace the body of `askHR` with an
 * API call that resolves to the same shape:
 *
 *   { answer: string, source: faq | null, related: faq[], matched: boolean }
 */

const STOPWORDS = new Set(
  'a an the i me my we our you your is are am do does did can could should would will to of for in on at by with and or if what when where who how which there be it this that about any have has get'.split(
    ' ',
  ),
)

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t && !STOPWORDS.has(t))
}

const stem = (t) => (t.length > 4 ? t.replace(/(ing|ed|es|s)$/, '') : t)

function score(tokens, faq) {
  const kw = new Set(faq.keywords.map(stem))
  const qWords = new Set(tokenize(faq.q).map(stem))
  const aWords = new Set(tokenize(faq.a).map(stem))
  return tokens.reduce((sum, raw) => {
    const t = stem(raw)
    if (kw.has(t)) return sum + 3
    if (qWords.has(t)) return sum + 2
    if (aWords.has(t)) return sum + 0.5
    return sum
  }, 0)
}

export function matchFaq(question) {
  const tokens = tokenize(question)
  const exact = faqs.find((f) => f.q.toLowerCase() === question.trim().toLowerCase())
  const ranked = faqs
    .map((f) => ({ faq: f, score: exact === f ? 100 : score(tokens, f) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
  return ranked
}

export async function askHR(question) {
  // Simulated latency keeps the UI honest about being request/response based.
  await new Promise((r) => setTimeout(r, 350))
  const ranked = matchFaq(question)
  const best = ranked[0]
  if (!best || best.score < 3) {
    return {
      matched: false,
      answer:
        'I couldn’t find that in the GET Companion FAQ. Please reach out to HR & Onboarding via the Support Directory — they’ll be happy to help.',
      source: null,
      related: ranked.slice(0, 2).map((r) => r.faq),
    }
  }
  return {
    matched: true,
    answer: best.faq.a,
    source: best.faq,
    related: ranked.slice(1, 3).filter((r) => r.score >= 3).map((r) => r.faq),
  }
}
