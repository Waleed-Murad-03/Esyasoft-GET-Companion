/**
 * Travel & arrival. Only confirmed commitments are stated here —
 * no airlines, classes, visa rules, amounts or pickup times.
 */
export const travelAudiences = [
  {
    id: 'india',
    title: 'GETs already living in India',
    summary: 'Transportation to reach the training campus (GCC) is arranged and provided as part of the Graduate Engineer Trainee Programme.',
  },
  {
    id: 'international',
    title: 'International talent',
    summary:
      'Travel and arrival logistics are coordinated by the programme team. Relevant programme travel expenses are covered or compensated according to the arrangements communicated to you.',
  },
]

/** The arrival journey, left to right. `mapUrl` adds a "View on map" link under the step. */
export const arrivalJourney = [
  { id: 'home', label: 'Home', detail: 'Wherever you’re joining from' },
  { id: 'arranged', label: 'Travel arranged', detail: 'Coordinated by the programme team' },
  { id: 'arrival', label: 'Arrival', detail: 'You land at the airport', mapUrl: 'https://maps.app.goo.gl/yJNFNHMBpz2RpB8P6' },
  { id: 'gcc', label: 'The GCC', detail: 'Esyasoft Global Capability Centre', mapUrl: 'https://maps.app.goo.gl/R8szbn2edZHMDSzD8' },
  { id: 'stay', label: 'Accommodation', detail: 'On the same campus' },
  { id: 'begin', label: 'Programme begins', detail: 'Day 1 — Leadership Orientation' },
]

/** Contact ids (from contacts.js) that handle travel questions. */
export const travelContactIds = ['chiranth', 'anneyappa']
