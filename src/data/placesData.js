/**
 * Places to explore around Mangaluru and Udupi — from the official tourism reference.
 * Only name and category were supplied; add distances/descriptions here when available.
 */
export const placesIntro = {
  title: 'Explore nearby',
  subtitle: 'Places to explore around Mangaluru and Udupi',
}

export const places = [
  { id: 'maravanthe', name: 'Maravanthe', category: 'Beach', kind: 'beach' },
  { id: 'panambur', name: 'Panambur', category: 'Beach', kind: 'beach' },
  { id: 'st-marys', name: 'St. Mary’s Island', category: 'Island', kind: 'island' },
  { id: 'arbi', name: 'Arbi Waterfall', category: 'Waterfall', kind: 'waterfall' },
  { id: 'sunset-point', name: 'Evening Sunset Point', category: 'Sunset view', kind: 'sunset' },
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