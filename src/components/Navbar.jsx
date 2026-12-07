import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/#services' },
  { name: 'News', path: '/news' },
  { name: 'Contact', path: '/contact' },
]

function SolarLogo({ scrolled }) {
  return (
    <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
      <svg
        width={scrolled ? 32 : 36}
        height={scrolled ? 32 : 36}
        viewBox="0 0 48 48"
        fill="none"
        style={{ transition: 'all 0.3s ease' }}
      >
        <circle cx="24" cy="24" r="10" fill="url(#logo-grad)" />
        <path d="M24 4 L24 10" stroke="#1565C0" strokeWidth="2" strokeLinecap="round" />
        <path d="M24 38 L24 44" stroke="#1565C0" strokeWidth="2" strokeLinecap="round" />
        <path d="M4 24 L10 24" stroke="#1565C0" strokeWidth="2" strokeLinecap="round" />
        <path d="M38 24 L44 24" stroke="#1565C0" strokeWidth="2" strokeLinecap="round" />
        <path d="M9.86 9.86 L14.1 14.1" stroke="#0D9668" strokeWidth="2" strokeLinecap="round" />
        <path d="M33.9 33.9 L38.14 38.14" stroke="#0D9668" strokeWidth="2" strokeLinecap="round" />
        <path d="M9.86 38.14 L14.1 33.9" stroke="#0D9668" strokeWidth="2" strokeLinecap="round" />
        <path d="M33.9 14.1 L38.14 9.86" stroke="#0D9668" strokeWidth="2" strokeLinecap="round" />
        <defs>
          <radialGradient id="logo-grad" cx="0.3" cy="0.3" r="0.7">
            <stop offset="0%" stopColor="#42A5F5" />
            <stop offset="100%" stopColor="#1565C0" />
          </radialGradient>
        </defs>
      </svg>
      <span style={{
        fontFamily: "'Clash Display', sans-serif",
        fontSize: scrolled ? '1.15rem' : '1.3rem',
        fontWeight: 600,
        color: '#0F1D2F',
        letterSpacing: '-0.01em',
        transition: 'all 0.3s ease',
      }}>
        Sureka Energies
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const handleNavClick = (path) => {
    if (path === '/#services') {
      if (location.pathname === '/') {
        const el = document.getElementById('services')
        if (el) {
          if (window.__lenis) {
            window.__lenis.scrollTo(el, { offset: -70, duration: 1.2 })
          } else {
            el.scrollIntoView({ behavior: 'smooth' })
          }
        }
      }
    }
    setMobileOpen(false)
  }

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 10000,
        padding: scrolled ? '0.6rem 0' : '1rem 0',
        background: scrolled ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.6)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: `1px solid rgba(21, 101, 192, ${scrolled ? '0.1' : '0.04'})`,
        transition: 'all 0.3s ease',
        boxShadow: scrolled ? '0 1px 10px rgba(0,0,0,0.04)' : 'none',
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <SolarLogo scrolled={scrolled} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
            {navLinks.map(link => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => handleNavClick(link.path)}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: location.pathname === link.path ? '#1565C0' : '#5B7A99',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => e.target.style.color = '#0F1D2F'}
                onMouseLeave={e => e.target.style.color = location.pathname === link.path ? '#1565C0' : '#5B7A99'}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem' }}>
              <Zap size={14} /> Get Free Quote
            </Link>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ display: 'none', background: 'none', border: 'none', color: '#0F1D2F', padding: '0.5rem' }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0, width: '280px', zIndex: 10001,
              background: 'rgba(255, 255, 255, 0.97)',
              backdropFilter: 'blur(30px)',
              borderLeft: '1px solid rgba(21, 101, 192, 0.1)',
              padding: '5rem 2rem 2rem',
              display: 'flex', flexDirection: 'column', gap: '0.5rem',
            }}
          >
            <button
              onClick={() => setMobileOpen(false)}
              style={{ position: 'absolute', top: '1.2rem', right: '1.2rem', background: 'none', border: 'none', color: '#0F1D2F', padding: '0.5rem' }}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>

            {navLinks.map((link, i) => (
              <motion.div key={link.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
                <Link
                  to={link.path}
                  onClick={() => handleNavClick(link.path)}
                  style={{
                    display: 'block', padding: '0.8rem 0',
                    fontFamily: "'Clash Display', sans-serif", fontSize: '1.2rem', fontWeight: 500,
                    color: location.pathname === link.path ? '#1565C0' : '#0F1D2F',
                    borderBottom: '1px solid rgba(21, 101, 192, 0.06)',
                  }}
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ marginTop: '1.5rem' }}>
              <Link to="/contact" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <Zap size={14} /> Get Free Quote
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 10000, background: 'rgba(0, 0, 0, 0.2)' }}
          />
        )}
      </AnimatePresence>

      <style>{`
        .desktop-nav { display: flex !important; }
        .mobile-menu-btn { display: none !important; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}
