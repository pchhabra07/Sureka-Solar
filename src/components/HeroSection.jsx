import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function HeroSection() {
  return (
    <section
      id="hero-section"
      style={{
        position: 'relative',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        background: '#0a0a0a',
      }}
    >
      {/* Background: first frame as static image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/frames/ezgif-frame-021.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Dark gradient overlay for text readability */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0.7) 100%)',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          maxWidth: '900px',
          padding: '0 1.5rem',
        }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1.25rem',
            background: 'rgba(245, 185, 66, 0.15)',
            border: '1px solid rgba(245, 185, 66, 0.3)',
            borderRadius: '999px',
            marginBottom: '2rem',
          }}
        >
          <div style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: '#f5b942',
            boxShadow: '0 0 8px rgba(245, 185, 66, 0.6)',
          }} />
          <span style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.8rem',
            fontWeight: 500,
            color: '#f5b942',
            letterSpacing: '0.05em',
          }}>
            Sureka Solar Energy
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            color: '#ffffff',
            letterSpacing: '-0.03em',
            marginBottom: '1.5rem',
          }}
        >
          Power Your Roof
          <br />
          <span style={{
            background: 'linear-gradient(135deg, #f5b942 0%, #e8930c 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            with Solar
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            fontWeight: 300,
            color: 'rgba(255, 255, 255, 0.7)',
            maxWidth: '550px',
            margin: '0 auto 3rem',
            lineHeight: 1.6,
          }}
        >
          Turn unused rooftop space into a clean energy powerhouse.
          <br />
          Watch the transformation unfold.
        </motion.p>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          onClick={() => {
            if (window.__lenis) {
              window.__lenis.scrollTo('#scroll-animation-container', { duration: 1.5 })
            } else {
              document.getElementById('scroll-animation-container')?.scrollIntoView({ behavior: 'smooth' })
            }
          }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            cursor: 'pointer',
          }}
          role="button"
          tabIndex={0}
          aria-label="Scroll down to animation"
        >
          <span style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.75rem',
            fontWeight: 500,
            color: 'rgba(255,255,255,0.45)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            transition: 'color 0.2s ease',
          }}>
            Scroll to Transform
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={20} style={{ color: 'rgba(255,255,255,0.4)' }} />
          </motion.div>
          <div style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(180deg, rgba(245,185,66,0.6) 0%, transparent 100%)',
          }} />
        </motion.div>
      </div>
    </section>
  )
}
