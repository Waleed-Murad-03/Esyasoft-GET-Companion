/**
 * Browser client for the server-side assistant. The browser never sees the OpenAI key —
 * it only talks to this app's own /api/chat endpoint.
 */
const TIMEOUT_MS = 30000

export async function getAssistantStatus() {
  try {
    const res = await fetch('/api/chat/status')
    if (!res.ok) return false
    const data = await res.json()
    return Boolean(data.configured)
  } catch {
    return false
  }
}

/** @returns {Promise<{status:'answer',answer:string}|{status:'out_of_scope'}|{status:'error'|'unconfigured',message:string}>} */
export async function askAssistant(messages, todayISO) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: messages.slice(-8), today: todayISO }),
      signal: controller.signal,
    })
    const data = await res.json().catch(() => ({}))
    if (data.status) return data
    return { status: 'error', message: 'The assistant is temporarily unavailable. Please try again.' }
  } catch (e) {
    return {
      status: 'error',
      message: e.name === 'AbortError' ? 'That took too long. Please try again.' : 'Could not reach the assistant. Check your connection and try again.',
    }
  } finally {
    clearTimeout(timer)
  }
}
