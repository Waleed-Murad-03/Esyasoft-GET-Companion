# Esyasoft GET Companion

**Your First 30 Days at Esyasoft**: a frontend-only onboarding companion for Graduate Engineer Trainees.

Built with React, Vite, Tailwind CSS v4, React Router and Lucide icons. Progress is saved in `localStorage`.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## Presenting (suggested 3-minute path)

**Home → My 30 Days → Learn & Work → Life & Culture (Life at the GCC) → Resources**

"Today" follows the real date. To preview a specific day, add `?date=YYYY-MM-DD` to any URL. For example, `/?date=2026-09-18` shows *Project Management & Agile Practices* as today, with *BESS & Communication Tech* next. A slim banner shows while a preview date is active, and **Use real date** turns it off. You can also set `demoDate` in `src/config/programme.js`.

To clear saved progress, use **Resources → Progress & Check-Ins → Reset saved progress**.

## Editing content

All content lives in `src/data/`. Components don't need to change.

| File | Contents |
| --- | --- |
| `calendarData.js` | The 30 days: titles, speakers, categories, prep, week themes, programme phases |
| `companyData.js` | Business verticals, impact stats, learning journey |
| `technologyData.js` | Technology landscape |
| `cultureData.js` | Values (Explore / Grow / Prosper), themes, network roles |
| `guidelinesData.js` | Daily schedule, dress code, campus conduct |
| `accommodationData.js` | GCC and accommodation photos with captions, welcome-kit items |
| `onboardingData.js` | Getting Started checklist and check-ins |
| `faqData.js` | FAQ entries (these also power the Ask HR Assistant) |
| `benefitsData.js` | Benefits |
| `contacts.js` | Support directory. **Add real contact details here** |
| `links.js` | Zoho and other system links. **Add real URLs here** |

Brand colours are defined once as tokens in `src/index.css` (`@theme`). The primary green is `#5D9A1B`.

### Placeholders to fill in

- **Links** (`links.js`): Zoho URLs are `null` and show "Link to be configured".
- **Contacts** (`contacts.js`): email, phone and channel are `null` and show "Contact details to be configured".
- **Day 1 date**: Day 1 is assumed to be **Mon 7 Sep 2026**, which allows two orientation days before the first known session on 9 Sep. Adjust the dates in `calendarData.js` if this is wrong.
- **Generic days** (`confirmed: false`) use safe labels such as *Domain Learning* or *Technical Foundation* until the Training Team shares the agenda.

### Ask HR Assistant

`src/services/hrAssistant.js` matches questions against the local FAQ. It is not an AI service. To connect a backend, replace `askHR()` with an API call that returns the same shape: `{ answer, source, related, matched }`.
