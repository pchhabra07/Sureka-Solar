import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sun } from 'lucide-react'

export default function CTASection() {
  return (
    <section
      id="scrolly-cta"
      style={{
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dark section with CTA */}
      <div
        style={{
          background: '#0a0a0a',
          padding: '6rem 1.5rem 4rem',
          position: 'relative',
        }}
      >
        {/* Subtle decorative glow */}
        <div style={{
          position: 'absolute',
          top: '-100px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '300px',
          background: 'radial-gradient(ellipse, rgba(245, 185, 66, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          style={{
            maxWidth: '700px',
            margin: '0 auto',
            textAlign: 'center',
            position: 'relative',
          }}
        >
          {/* Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '56px',
              height: '56px',
              borderRadius: '16px',
              background: 'rgba(245, 185, 66, 0.1)',
              border: '1px solid rgba(245, 185, 66, 0.2)',
              marginBottom: '2rem',
            }}
          >
            <Sun size={24} style={{ color: '#f5b942' }} />
          </motion.div>

          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.1,
              marginBottom: '1rem',
              letterSpacing: '-0.03em',
            }}
          >
            Get Solar for{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #f5b942 0%, #e8930c 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Your Home
            </span>
          </h2>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(0.95rem, 1.8vw, 1.15rem)',
              fontWeight: 300,
              color: 'rgba(255, 255, 255, 0.55)',
              lineHeight: 1.7,
              maxWidth: '500px',
              margin: '0 auto 2.5rem',
            }}
          >
            Start saving from day one. Our certified engineers deliver a complete
            solar setup with a 25-year performance guarantee.
          </p>

          <Link
            to="/contact"
            id="scrolly-cta-button"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.65rem',
              padding: '1rem 2.5rem',
              background: 'linear-gradient(135deg, #f5b942 0%, #e8930c 100%)',
              color: '#0a0a0a',
              fontFamily: "'Inter', sans-serif",
              fontWeight: 700,
              fontSize: '1rem',
              border: 'none',
              borderRadius: '999px',
              textDecoration: 'none',
              boxShadow: '0 4px 25px rgba(245, 185, 66, 0.3), 0 0 60px rgba(245, 185, 66, 0.1)',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 6px 35px rgba(245, 185, 66, 0.45), 0 0 80px rgba(245, 185, 66, 0.15)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 25px rgba(245, 185, 66, 0.3), 0 0 60px rgba(245, 185, 66, 0.1)'
            }}
          >
            Get Free Consultation <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>

      {/* Gradient bridge: dark → white (existing theme) */}
      <div
        style={{
          height: '150px',
          background: 'linear-gradient(180deg, #0a0a0a 0%, #1a1a2e 20%, #2d3a4a 40%, #6b8299 60%, #b0c4d8 80%, #FFFFFF 100%)',
        }}
      />
    </section>
  )
}
