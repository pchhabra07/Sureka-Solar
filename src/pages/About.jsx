import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const pageTransition = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.4 } }

const timeline = [
  { year: '2015', title: 'Company Founded', desc: 'First residential rooftop installation in South Delhi' },
  { year: '2017', title: 'Expanded to 5 Cities', desc: 'Crossed 500 installations across North India' },
  { year: '2019', title: 'Commercial Solar Division', desc: 'Launched large-scale commercial rooftop solutions' },
  { year: '2021', title: '50 MW Installed Capacity', desc: 'Crossed 50 MW of total installed solar capacity' },
  { year: '2023', title: 'Solar Financing Program', desc: 'Launched zero-cost EMI financing for residential solar' },
  { year: '2025', title: '5,000+ Installations', desc: '12 cities, 120+ engineers, and counting' },
]

const team = [
  { name: 'Ankit Sureka', role: 'Founder & CEO', initials: 'AS' },
  { name: 'Meera Kapoor', role: 'Head of Engineering', initials: 'MK' },
  { name: 'Rohit Jain', role: 'VP Sales & Partnerships', initials: 'RJ' },
  { name: 'Divya Nair', role: 'Head of Customer Success', initials: 'DN' },
]

const certifications = ['MNRE Certified', 'BIS Certified', 'ISO 9001:2015', 'Waaree Solar Partner', 'Adani Solar Partner', 'Vikram Solar Partner']

export default function About() {
  return (
    <motion.div {...pageTransition}>
      {/* HERO */}
      <section style={{ background: 'linear-gradient(180deg, var(--color-surface) 0%, #FFFFFF 100%)', paddingTop: '8rem', paddingBottom: '4rem' }}>
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
            <Link to="/" style={{ color: '#1565C0' }}>Home</Link><ChevronRight size={14} /><span>About</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
            About Sureka Solar
          </motion.h1>
        </div>
      </section>

      {/* STORY + TIMELINE */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="section-container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }} className="story-grid">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '2rem', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '1.5rem' }}>Our Story</h2>
              <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.9, marginBottom: '1.5rem' }}>
                Founded in 2015 by Ankit Sureka, a BITS Pilani electrical engineer, Sureka Solar started with a single rooftop installation in South Delhi. Today, with a team of 120+ engineers across 12 Indian cities, we are one of North India's fastest-growing solar companies.
              </p>
              <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.9, marginBottom: '2rem' }}>
                Our journey has been driven by a simple belief: clean energy should be accessible, affordable, and reliable. From residential rooftops to industrial-scale installations, we have engineered over 5,000 solar projects.
              </p>
              <div style={{ padding: '1.5rem', background: 'rgba(21,101,192,0.04)', border: '1px solid rgba(21,101,192,0.1)', borderRadius: '12px', borderLeft: '3px solid #1565C0' }}>
                <h3 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#1565C0', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Our Mission</h3>
                <p style={{ fontSize: '1rem', color: 'var(--color-text-primary)', lineHeight: 1.7, fontStyle: 'italic' }}>
                  "To make clean, affordable solar energy accessible to every Indian home and business."
                </p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
              <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '2rem', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '2rem' }}>Our Journey</h2>
              <div style={{ position: 'relative', paddingLeft: '2rem' }}>
                <div style={{ position: 'absolute', left: '6px', top: '8px', bottom: '8px', width: '2px', background: 'linear-gradient(180deg, #1565C0, #0D9668, transparent)' }} />
                {timeline.map((item, i) => (
                  <motion.div key={item.year} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
                    style={{ position: 'relative', paddingBottom: i < timeline.length - 1 ? '2rem' : 0 }}>
                    <div style={{ position: 'absolute', left: '-2rem', top: '4px', width: '14px', height: '14px', borderRadius: '50%', background: '#FFFFFF', border: '2px solid #1565C0', transform: 'translateX(-0.5px)' }} />
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8rem', fontWeight: 600, color: '#1565C0', letterSpacing: '0.05em' }}>{item.year}</span>
                    <h4 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '1.05rem', fontWeight: 600, color: 'var(--color-text-primary)', marginTop: '0.25rem' }}>{item.title}</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.25rem', lineHeight: 1.6 }}>{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
        <style>{`@media (max-width: 768px) { .story-grid { grid-template-columns: 1fr !important; gap: 3rem !important; } }`}</style>
      </section>

      {/* TEAM */}
      <section className="section-padding" style={{ background: 'var(--color-surface)' }}>
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title">Leadership Team</h2>
            <p className="section-subtitle" style={{ margin: '0.5rem auto 0' }}>The people driving India's solar revolution</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }} className="team-grid">
            {team.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '2rem', textAlign: 'center', transition: 'box-shadow 0.3s ease' }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 8px 25px rgba(21,101,192,0.08)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                <div style={{ width: '80px', height: '80px', margin: '0 auto 1.25rem', borderRadius: '50%', background: 'linear-gradient(135deg, rgba(21,101,192,0.08), rgba(13,150,104,0.08))', border: '2px solid rgba(21,101,192,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '1.5rem', fontWeight: 600, color: '#1565C0' }}>{m.initials}</span>
                </div>
                <h3 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '1.1rem', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '0.3rem' }}>{m.name}</h3>
                <p style={{ fontSize: '0.85rem', color: '#0D9668', fontWeight: 500 }}>{m.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <style>{`
          @media (max-width: 1024px) { .team-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (max-width: 480px) { .team-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 className="section-title">Certifications & Partners</h2>
            <p className="section-subtitle" style={{ margin: '0.5rem auto 0' }}>Industry-recognized certifications and Tier-1 panel partnerships</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            {certifications.map(c => (
              <span key={c} style={{ padding: '0.6rem 1.25rem', background: 'rgba(21,101,192,0.04)', border: '1px solid rgba(21,101,192,0.12)', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 500, color: '#1565C0' }}>{c}</span>
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
