import gccExterior from '../assets/images/gcc-exterior.jpeg'
import workspace from '../assets/images/workspace.jpeg'
import recreation from '../assets/images/recreational-zone.jpeg'
import cafeteria from '../assets/images/cafeteria.jpeg'
import gym from '../assets/images/gym.jpeg'
import bedroom from '../assets/images/bedroom.jpeg'
import livingRoom from '../assets/images/living-room.jpeg'
import kitchen from '../assets/images/kitchen.jpeg'
import bathroom from '../assets/images/bathroom.jpeg'
import welcomeKit from '../assets/images/welcome-kit.jpeg'

/** Real photographs of the GCC campus and accommodation. Captions describe only what is visible. */
export const galleryGroups = [
  { id: 'all', label: 'All' },
  { id: 'campus', label: 'Campus' },
  { id: 'stay', label: 'Accommodation' },
]

export const gallery = [
  {
    id: 'gcc',
    group: 'campus',
    src: gccExterior,
    title: 'GCC Campus',
    caption: 'The Esyasoft Global Capability Centre — where you train, work and stay.',
    featured: true,
  },
  { id: 'workspace', group: 'campus', src: workspace, title: 'Workspace', caption: 'Open-plan workspace with natural light and garden views.' },
  { id: 'recreation', group: 'campus', src: recreation, title: 'Recreation', caption: 'Lounge seating and a foosball table in the recreational zone.' },
  { id: 'cafeteria', group: 'campus', src: cafeteria, title: 'Cafeteria', caption: 'A bright, spacious dining area.' },
  { id: 'gym', group: 'campus', src: gym, title: 'Gym', caption: 'In-house gym with strength-training equipment.' },
  { id: 'bedroom', group: 'stay', src: bedroom, title: 'Bedroom', caption: 'Air-conditioned twin-bed room with large windows.' },
  { id: 'living', group: 'stay', src: livingRoom, title: 'Living Area', caption: 'Shared living area with seating and a TV.' },
  { id: 'kitchen', group: 'stay', src: kitchen, title: 'Kitchen', caption: 'Kitchen with refrigerator, water purifier and washing machine.' },
  { id: 'bathroom', group: 'stay', src: bathroom, title: 'Bathroom', caption: 'Vanity area with a separate glass-enclosed shower.' },
]

export const welcomeKitImage = welcomeKit
export const gccImage = gccExterior

/** Items visible in the welcome-kit photograph. */
export const welcomeKitItems = [
  { label: 'Official Esyasoft polo T-shirts', note: 'Wear on Days 1–2' },
  { label: 'Graduate Programme welcome booklet' },
  { label: 'Notebook & pen' },
  { label: 'Esyasoft mug' },
  { label: 'Smart bottle with LED temperature display' },
  { label: 'Company brochure' },
]
