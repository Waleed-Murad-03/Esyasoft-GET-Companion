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
import companyLaptopPhoto from '../assets/images/company-laptop.jpg'
import { galleryItems } from './campusData'

export { galleryGroups, welcomeKitItems, companyLaptop, gccFacts } from './campusData'

/** Real photographs, matched to their captions by id. */
const images = {
  gcc: gccExterior,
  workspace,
  recreation,
  cafeteria,
  gym,
  bedroom,
  living: livingRoom,
  kitchen,
  bathroom,
}

export const gallery = galleryItems.map((item) => ({ ...item, src: images[item.id] }))
export const welcomeKitImage = welcomeKit
export const laptopImage = companyLaptopPhoto
export const gccImage = gccExterior
