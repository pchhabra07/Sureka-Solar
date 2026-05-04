import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Zap, Home as HomeIcon, Building2, Banknote, WifiOff, Wrench, BarChart2, CheckCircle, ArrowRight } from 'lucide-react'
import HeroCanvas from '../components/HeroCanvas'
import StatsStrip from '../components/StatsStrip'
import ServiceCard from '../components/ServiceCard'
import TestimonialCarousel from '../components/TestimonialCarousel'

const pageTransition = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.4 } }

const services = [
  { icon: HomeIcon, title: 'Residential Solar', description: 'Transform your home with rooftop solar panels. Reduce electricity bills by up to 90% with our customized residential solutions.' },
  { icon: Building2, title: 'Commercial Rooftop', description: 'Large-scale rooftop installations for offices, factories, and warehouses. Maximize your roof space and minimize operational costs.' },
  { icon: Banknote, title: 'Solar Financing', description: 'Go solar with zero upfront investment. Our flexible EMI plans and subsidy assistance make clean energy affordable for everyone.' },
  { icon: WifiOff, title: 'Off-Grid Systems', description: 'Complete energy independence for remote locations. Battery-backed solar systems designed for uninterrupted power supply.' },
  { icon: Wrench, title: 'Annual Maintenance', description: 'Comprehensive AMC plans to keep your solar system at peak efficiency. Regular cleaning, monitoring, and prompt repairs.' },
  { icon: BarChart2, title: 'Net Metering Consultation', description: 'Expert guidance on net metering policies and paperwork. Earn credits from your excess solar generation effortlessly.' },
]

const differentiators = ['Same-Week Installation Guarantee', 'In-House MNRE Certified Engineers', '25-Year Panel Performance Warranty', 'Zero-Cost Site Assessment']

export default function Home() {
  return (
    <motion.div {...pageTransition}>
      {/* HERO */}
      <section style={{
        position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden',
        background: 'linear-gradient(135deg, #0B1F3A 0%, #0E2A4F 40%, #0B2E42 70%, #0A3637 100%)',
      }}>
        <HeroCanvas />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1280px', margin: '0 auto', padding: '8rem 1.5rem 4rem', width: '100%' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', background: 'rgba(66,165,245,0.12)', border: '1px solid rgba(66,165,245,0.25)', borderRadius: '999px', marginBottom: '1.5rem' }}>
            <Zap size={14} style={{ color: '#42A5F5' }} />
            <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#93C5FD', letterSpacing: '0.02em' }}>India's Most Trusted Solar Partner</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.35 }}
            style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 700, lineHeight: 1.1, maxWidth: '700px', marginBottom: '1.5rem', color: '#FFFFFF' }}>
            Powering Tomorrow, Today.
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }}
            style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)', color: 'rgba(255,255,255,0.65)', maxWidth: '560px', lineHeight: 1.8, marginBottom: '2rem' }}>
            From rooftop to grid — Sureka Solar delivers end-to-end solar energy solutions with certified engineers and a 25-year performance guarantee.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.65 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-primary"><Zap size={16} /> Get Free Quote</Link>
            <a href="#services" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem 2rem', background: 'transparent', color: '#FFFFFF', fontWeight: 600, fontSize: '0.95rem', border: '1.5px solid rgba(255,255,255,0.25)', borderRadius: '999px', transition: 'all 0.3s ease' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.5)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; e.currentTarget.style.background = 'transparent' }}>
              Explore Solutions <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '120px', background: 'linear-gradient(transparent, #FFFFFF)', zIndex: 1 }} />
      </section>

      <StatsStrip />

      {/* SERVICES */}
      <section id="services" className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 className="section-title">What We Offer</h2>
            <p className="section-subtitle" style={{ margin: '0.5rem auto 0' }}>Comprehensive solar energy solutions tailored to your needs</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="services-grid">
            {services.map((s, i) => <ServiceCard key={s.title} icon={s.icon} title={s.title} description={s.description} delay={i * 0.08} />)}
          </div>
        </div>
        <style>{`
          @media (max-width: 1024px) { .services-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (max-width: 640px) { .services-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-padding" style={{ background: 'var(--color-surface)' }}>
        <div className="section-container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }} className="why-choose-grid">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="section-title" style={{ textAlign: 'left' }}>Why Choose Sureka Solar</h2>
              <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
                We don't just install panels — we engineer complete solar ecosystems backed by India's most comprehensive service guarantee.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {differentiators.map((item, i) => (
                  <motion.div key={item} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <CheckCircle size={20} style={{ color: '#0D9668', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--color-text-primary)' }}>{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 400 400" fill="none" style={{ width: '100%', maxWidth: '400px' }}>
                {[...Array(16)].map((_, i) => {
                  const row = Math.floor(i / 4), col = i % 4
                  const x = 60 + col * 75, y = 80 + row * 75
                  return (
                    <g key={i}>
                      <rect x={x} y={y} width="60" height="55" rx="4" fill="none" stroke="url(#panel-gradient-light)" strokeWidth="1.5" opacity={0.4 + (i % 3) * 0.2} />
                      <line x1={x + 20} y1={y} x2={x + 20} y2={y + 55} stroke="rgba(21,101,192,0.1)" strokeWidth="0.5" />
                      <line x1={x + 40} y1={y} x2={x + 40} y2={y + 55} stroke="rgba(21,101,192,0.1)" strokeWidth="0.5" />
                      <line x1={x} y1={y + 18} x2={x + 60} y2={y + 18} stroke="rgba(21,101,192,0.1)" strokeWidth="0.5" />
                      <line x1={x} y1={y + 37} x2={x + 60} y2={y + 37} stroke="rgba(21,101,192,0.1)" strokeWidth="0.5" />
                    </g>
                  )
                })}
                <circle cx="200" cy="200" r="140" fill="url(#glow-gradient-light)" opacity="0.08" />
                <defs>
                  <linearGradient id="panel-gradient-light" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#42A5F5" /><stop offset="100%" stopColor="#0D9668" /></linearGradient>
                  <radialGradient id="glow-gradient-light" cx="0.5" cy="0.5" r="0.5"><stop offset="0%" stopColor="#1565C0" /><stop offset="100%" stopColor="transparent" /></radialGradient>
                </defs>
              </svg>
            </motion.div>
          </div>
        </div>
        <style>{`@media (max-width: 768px) { .why-choose-grid { grid-template-columns: 1fr !important; gap: 2rem !important; } }`}</style>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-subtitle" style={{ margin: '0.5rem auto 0' }}>Trusted by thousands of homeowners and businesses across India</p>
          </motion.div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{
        background: 'linear-gradient(135deg, #0B1F3A 0%, #0E2A4F 50%, #0A3637 100%)',
        padding: '5rem 1.5rem', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', right: '-100px', top: '-100px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(66,165,245,0.1) 0%, transparent 70%)' }} />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', fontWeight: 600, color: '#FFFFFF', marginBottom: '1rem' }}>
            Ready to Switch to Solar?
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: '2rem' }}>
            Get a free site assessment from our certified engineers — no commitment required.
          </p>
          <Link to="/contact" className="btn-primary" style={{ fontSize: '1rem', padding: '1rem 2.5rem' }}>Book Free Assessment</Link>
        </motion.div>
      </section>
    </motion.div>
  )
}
