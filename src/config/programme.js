/**
 * Programme-level configuration.
 * The start date and length live in src/data/journeyData.js (PROGRAM_START_DATE).
 */
export const PROGRAMME = {
  name: 'Graduate Engineer Trainee Programme',
  shortName: 'GET Programme',

  /**
   * Presentation helper. Set to an ISO date (e.g. '2026-09-18') to preview
   * the app as if it were that day. Leave null to use the real date.
   * You can also append ?date=2026-09-18 to any URL for the current session.
   */
  demoDate: null,
}

export const STORAGE_PREFIX = 'esy-get:'
