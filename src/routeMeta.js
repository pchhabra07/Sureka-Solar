export const siteOrigin = 'https://sureka-energies.vercel.app'

export const pages = {
  '/': {
    title: 'Rooftop Solar Installation in Delhi | Sureka Energies',
    description: 'Explore rooftop solar for homes, businesses and industrial sites in Delhi and discuss the right system for your roof with Sureka Energies.',
  },
  '/about': {
    title: 'About Our Delhi Solar Team | Sureka Energies',
    description: 'Meet Sureka Energies in Mangolpuri, New Delhi. Learn how we approach rooftop installations, panel cleaning and system maintenance.',
  },
  '/contact': {
    title: 'Discuss Your Solar Project | Sureka Energies',
    description: 'Contact our Delhi office by phone or email, or prepare a rooftop solar installation or maintenance enquiry for WhatsApp.',
  },
}

export const missingPage = {
  title: 'Page not found | Sureka Energies',
  description: 'Find your way back to Sureka Energies rooftop solar services or contact our Delhi office.',
}

export function pagePath(pathname) {
  return pathname.replace(/\/+$/, '').toLowerCase() || '/'
}
