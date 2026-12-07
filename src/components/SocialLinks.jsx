import { company } from '../company'

function InstagramIcon() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.4" /><circle cx="17.7" cy="6.5" r="1.15" fill="currentColor" stroke="none" />
  </svg>
}

function FacebookIcon() {
  return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.5-3.89 3.78-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
  </svg>
}

export default function SocialLinks() {
  return <div className="social-links">
    <a href={company.instagram} aria-label="Sureka Energies on Instagram"><InstagramIcon />Instagram</a>
    <a href={company.facebook} aria-label="Sureka Energies on Facebook"><FacebookIcon />Facebook</a>
  </div>
}
