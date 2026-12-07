import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Brand from './Brand'
import SocialLinks from './SocialLinks'
import { company } from '../company'

export default function Footer() {
  return <footer className="site-footer">
    <div className="shell">
      <div className="footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>We plan and install rooftop solar for homes, businesses and industrial sites. Our team in New Delhi also handles cleaning and maintenance for existing systems.</p>
        </div>
        <nav className="footer-column" aria-label="Footer navigation">
          <h2>Explore</h2>
          <Link to="/">Home</Link>
          <Link to="/about">About us</Link>
          <Link to="/about#pm-surya-ghar">PM Surya Ghar</Link>
          <Link to="/contact">Talk to us</Link>
        </nav>
        <div className="footer-column">
          <h2>Delhi office</h2>
          <address>{company.street}<br />{company.area}<br />{company.city}</address>
          <a href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([company.street, company.area, company.city].join(', '))}>View on map <ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>
        <div className="footer-column footer-contact">
          <h2>Get in touch</h2>
          <a href={'tel:' + company.tel}>{company.phone}</a>
          <a href={'mailto:' + company.email}>{company.email}</a>
        </div>
      </div>
      <section className="footer-service">
        <div>
          <h2>Already have rooftop solar?</h2>
          <p>Tell us where your system is installed and what needs attention.</p>
        </div>
        <Link to="/contact?type=Cleaning%20and%20maintenance">Ask about maintenance <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </section>
      <div className="footer-base">
        <small>© {new Date().getFullYear()} {company.name}</small>
        <SocialLinks />
      </div>
    </div>
  </footer>
}
