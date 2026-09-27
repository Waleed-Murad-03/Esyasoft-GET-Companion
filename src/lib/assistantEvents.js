/** Tiny event bridge so any component can open the global assistant. */
export const OPEN_ASSISTANT_EVENT = 'esy:open-assistant'

export function openAssistant(prompt) {
  window.dispatchEvent(new CustomEvent(OPEN_ASSISTANT_EVENT, { detail: typeof prompt === 'string' ? { prompt } : {} }))
}
