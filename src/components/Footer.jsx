import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
)
const InstagramIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
)
const YoutubeIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
)
const TwitterIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
)

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
  { name: 'Latest News', path: '/news' },
]

const services = ['Residential Solar', 'Commercial Rooftop', 'Solar Financing', 'Off-Grid Systems', 'Annual Maintenance', 'Net Metering']

const socialLinks = [
  { icon: LinkedinIcon, label: 'LinkedIn', href: '#' },
  { icon: InstagramIcon, label: 'Instagram', href: '#' },
  { icon: YoutubeIcon, label: 'YouTube', href: '#' },
  { icon: TwitterIcon, label: 'Twitter/X', href: '#' },
]

export default function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(180deg, #0B1F3A 0%, #081829 100%)',
      borderTop: '1px solid rgba(66, 165, 245, 0.1)',
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '4rem 1.5rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '3rem' }} className="footer-grid">
          {/* Logo + tagline */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="10" fill="url(#footer-grad)" />
                <path d="M24 4 L24 10" stroke="#42A5F5" strokeWidth="2" strokeLinecap="round" />
                <path d="M24 38 L24 44" stroke="#42A5F5" strokeWidth="2" strokeLinecap="round" />
                <path d="M4 24 L10 24" stroke="#42A5F5" strokeWidth="2" strokeLinecap="round" />
                <path d="M38 24 L44 24" stroke="#42A5F5" strokeWidth="2" strokeLinecap="round" />
                <defs><radialGradient id="footer-grad" cx="0.3" cy="0.3" r="0.7"><stop offset="0%" stopColor="#42A5F5" /><stop offset="100%" stopColor="#1565C0" /></radialGradient></defs>
              </svg>
              <span style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '1.15rem', fontWeight: 600, color: '#FFFFFF' }}>Sureka Solar</span>
            </Link>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.55)' }}>
              End-to-end solar energy solutions with certified engineers and a 25-year performance warranty. Powering India's clean energy future.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
              {socialLinks.map(social => (
                <a key={social.label} href={social.href} aria-label={social.label} target="_blank" rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(66, 165, 245, 0.08)', border: '1px solid rgba(66, 165, 245, 0.12)', color: 'rgba(255,255,255,0.5)', transition: 'all 0.2s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(66, 165, 245, 0.15)'; e.currentTarget.style.color = '#42A5F5'; e.currentTarget.style.borderColor = 'rgba(66, 165, 245, 0.3)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(66, 165, 245, 0.08)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.borderColor = 'rgba(66, 165, 245, 0.12)' }}
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1.25rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {quickLinks.map(link => (
                <li key={link.name}><Link to={link.path} style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)', transition: 'color 0.2s ease' }} onMouseEnter={e => e.target.style.color = '#42A5F5'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}>{link.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1.25rem' }}>Services</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {services.map(s => <li key={s}><span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)' }}>{s}</span></li>)}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1.25rem' }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ color: '#42A5F5', marginTop: '3px', flexShrink: 0 }} />
                <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>Plot 14, Okhla Industrial Area, Phase II, New Delhi – 110020</span>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <Phone size={16} style={{ color: '#42A5F5', flexShrink: 0 }} />
                <a href="tel:+919810000000" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)' }}>+91-98100-00000</a>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <Mail size={16} style={{ color: '#42A5F5', flexShrink: 0 }} />
                <a href="mailto:info@surekasolar.in" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)' }}>info@surekasolar.in</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(66, 165, 245, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)' }}>&copy; 2025 Sureka Solar Pvt. Ltd. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = '#42A5F5'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}>Privacy Policy</a>
            <a href="#" style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = '#42A5F5'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}>Terms of Service</a>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 480px) { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  )
}
