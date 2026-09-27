# Esyasoft GET Companion

**Your First 90 Days at Esyasoft** — a companion that guides Graduate Engineer Trainees from arrival and onboarding through their first 90 days.

Built with React, Vite, Tailwind CSS v4 and React Router, plus a small server-side endpoint for the AI assistant.

## Run it

```bash
npm install
cp .env.example .env   # then add your OPENAI_API_KEY
npm run dev            # http://localhost:5173 (includes /api/chat)
npm run build          # production build → dist/
npm start              # serve dist/ + /api on http://localhost:4173
```

## The assistant (secure setup)

- The browser only calls this app's own `POST /api/chat`. **Only the server talks to OpenAI.**
- `OPENAI_API_KEY` and `OPENAI_MODEL` (default `gpt-4.1-mini`) are read from `.env` on the server. Never prefix them with `VITE_`. `.env` is git-ignored.
- It answers **only** Esyasoft / GET questions, using knowledge built from the same `src/data/*.js` files the UI renders, plus `shared/companyKnowledge.json`. Out-of-scope questions get no reply.
- Without a key, the assistant shows an "unavailable" state and everything else keeps working.
- Code: `server/chat.js` (handler, scope, rate limiting), `server/knowledge.js` (knowledge builder), `src/components/assistant/ChatWidget.jsx` (UI).

## Presenting

Suggested path: **Home → My 90 Days → Onboarding → Learn & Work (map) → Life & Culture → Resources**, with the assistant open at any point.

Add `?date=YYYY-MM-DD` to any URL to preview a specific day. For example, `/?date=2026-09-18` shows *Project Management & Agile Practices* as today. **Use real date** in the banner turns the preview off.

## Editing content (`src/data/`)

| File | Contents |
| --- | --- |
| `journeyData.js` | `PROGRAM_START_DATE`, 3 stages, confirmed sessions (keyed by date), holidays. Unlisted weekdays show "Details coming soon". |
| `onboardingData.js` | Onboarding steps, Day 1, documents & Zoho checklist, check-ins |
| `travelData.js` | Travel & arrival (India / international) |
| `contacts.js` | Who to contact. **Add emails and phone numbers here** to activate the buttons. |
| `benefitsData.js` | Salary, Health Insurance, Parents Insurance, NPS |
| `campusData.js` | GCC facts, gallery captions, welcome kit, company laptop |
| `placesData.js` | Places to explore nearby, weekend city transport |
| `locationsData.js` | Esyasoft locations for the map |
| `guidelinesData.js` | Daily schedule, dress code, campus rules |
| `companyData.js` / `technologyData.js` | Verticals, impact, learning journey, technology landscape |
| `links.js` | Zoho links (`null` shows "Link to be configured") and quick actions |

To add Days 31–90 content, add entries to `programmeSessions` in `journeyData.js` using the date as the key. The UI and the assistant pick them up automatically.
