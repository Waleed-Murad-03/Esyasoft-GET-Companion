/**
 * Places to explore around Mangaluru and Udupi — from the official tourism reference.
 * Only name and category were supplied; add distances/descriptions here when available.
 */
export const placesIntro = {
  title: 'Explore nearby',
  subtitle: 'Places to explore around Mangaluru and Udupi',
}

/** Photos are matched by id in LifeSections.jsx (this file is also read by the chat server, so no image imports here). */
const mapsSearch = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const places = [
  { id: 'tannirbhavi', name: 'Tannirbhavi Beach', category: 'Beach', maps: mapsSearch('Tannirbhavi Beach, Mangaluru') },
  { id: 'kaup', name: 'Kaup Lighthouse', category: 'Lighthouse', maps: mapsSearch('Kaup Lighthouse, Kaup, Udupi') },
  { id: 'st-marys', name: 'St. Mary’s Island', category: 'Island', maps: mapsSearch("St. Mary's Island, Malpe, Udupi") },
  { id: 'pilikula', name: 'Pilikula Nisargadhama', category: 'Nature park', maps: mapsSearch('Pilikula Nisargadhama, Mangaluru') },
  { id: 'kateel', name: 'Kateel Durga Parameshwari Temple', category: 'Temple', maps: mapsSearch('Sri Durga Parameshwari Temple, Kateel') },
]

/** Getting around: the programme's Saturday bus and autos (three-wheeled auto rickshaws). */
export const cityTransport = {
  bus: {
    title: 'Saturday city bus',
    text: 'Arranged by the programme to take you into the city.',
    from: 'GCC Campus',
    to: 'Mangaluru',
    leavesFrom: '9:30',
    leavesTo: '17:30',
  },
  auto: {
    title: 'Auto',
    text: 'The local three-wheeled auto rickshaw, for getting around on your own.',
    options: [
      { id: 'uber', title: 'Book on Uber', text: 'Request an Uber Auto from the app.' },
      { id: 'stand', title: 'Auto stand', text: 'About 100 m from the building — turn left as you exit.' },
    ],
  },
}