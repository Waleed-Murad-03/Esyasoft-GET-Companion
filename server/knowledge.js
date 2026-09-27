/**
 * Builds the assistant's approved knowledge from the SAME data files the UI renders,
 * so facts are never duplicated. Only text is included (icons/images are stripped).
 */
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dataUrl = (name) => new URL(`../src/data/${name}.js`, import.meta.url).href

let cached = null

/** Drop icon components and other non-text values. */
const clean = (value) => JSON.parse(JSON.stringify(value, (key, v) => (key === 'icon' || typeof v === 'function' ? undefined : v)))

export async function loadKnowledge() {
  if (cached) return cached
  const [journey, onboarding, travel, contacts, benefits, campus, guidelines, company, technology, locations, places, supplementary] =
    await Promise.all([
      import(dataUrl('journeyData')),
      import(dataUrl('onboardingData')),
      import(dataUrl('travelData')),
      import(dataUrl('contacts')),
      import(dataUrl('benefitsData')),
      import(dataUrl('campusData')),
      import(dataUrl('guidelinesData')),
      import(dataUrl('companyData')),
      import(dataUrl('technologyData')),
      import(dataUrl('locationsData')),
      import(dataUrl('placesData')),
      readFile(path.join(root, 'shared', 'companyKnowledge.json'), 'utf8').then(JSON.parse),
    ])

  const days = journey.journeyDays
  const confirmedDays = days
    .filter((d) => !d.contentPending && d.type !== 'weekend')
    .map((d) => ({ day: d.day, date: d.date, title: d.fullTitle, type: d.type, category: d.category, speakers: d.speakers, description: d.description }))

  cached = clean({
    programme: {
      name: 'Esyasoft Graduate Engineer Trainee (GET) Programme',
      startDate: journey.PROGRAM_START_DATE,
      endDateOfFirst90Days: days[days.length - 1].date,
      totalDays: journey.PROGRAM_TOTAL_DAYS,
      stages: journey.journeyStages,
      graduateProgrammePhases: journey.programmePhases,
      confirmedDays,
      pendingDaysNote:
        'Every other working day (Monday–Friday) in the 90 days has programme details still to be confirmed by the Training Team. Saturdays and Sundays are normally off.',
      notes: supplementary.programmeNotes,
    },
    onboarding: {
      beforeYouJoin: onboarding.beforeYouJoin,
      dayOne: onboarding.dayOne,
      documentsAndZohoChecklist: onboarding.onboardingTaskGroups,
      checkIns: onboarding.checkIns,
    },
    travelAndArrival: { audiences: travel.travelAudiences, arrivalJourney: travel.arrivalJourney },
    contacts: contacts.contacts.map((c) => ({ ...c, email: c.email || 'not yet provided', phone: c.phone || 'not yet provided' })),
    benefits: { salary: benefits.salary, cover: benefits.protectionBenefits },
    gccAndAccommodation: {
      facts: campus.gccFacts,
      facilitiesShownInPhotos: campus.galleryItems.map(({ title, caption }) => ({ title, caption })),
      welcomeKit: campus.welcomeKitItems,
      companyLaptop: campus.companyLaptop,
    },
    dailyLifeAndGuidelines: { schedule: guidelines.dailySchedule, dressCode: guidelines.dressCode, campusRules: guidelines.conductRules },
    company: {
      ...company.company,
      businessVerticals: company.verticals,
      impact: company.impact.stats,
      graduateLearningJourney: company.learningJourney,
      specializationTracks: company.specializationTracks,
      locations: locations.locations.map(({ label, city, country }) => ({ company: label, city, country })),
    },
    technologyLandscape: technology.technologyCategories.map(({ title, items }) => ({ area: title, technologies: items })),
    weekendsAndNearby: { weekendTransport: places.weekendTransport, placesToVisit: places.places, region: places.placesIntro.subtitle },
    notYetProvided: supplementary.notYetProvided,
  })
  return cached
}

/** Today's programme context for a given ISO date (supplied by the browser). */
export async function todayContext(todayISO) {
  const k = await loadKnowledge()
  const { journeyDays } = await import(dataUrl('journeyData'))
  const entry = journeyDays.find((d) => d.date === todayISO)
  if (!entry) return { date: todayISO, note: todayISO < k.programme.startDate ? 'Before the programme starts.' : 'After the first 90 days.' }
  return {
    date: todayISO,
    programmeDay: entry.day,
    stage: entry.stage,
    title: entry.contentPending ? 'Programme details to be confirmed' : entry.fullTitle,
    type: entry.type,
    speakers: entry.speakers,
  }
}
