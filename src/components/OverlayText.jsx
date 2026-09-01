import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const phases = [
  {
    start: 0.12,
    end: 0.36,
    peak: 0.23,
    title: 'Unused Roof',
    accent: '→ Energy Asset',
    subtitle: 'Every empty rooftop is a missed opportunity for clean power generation.',
  },
  {
    start: 0.42,
    end: 0.66,
    peak: 0.53,
    title: 'Reduce Bills.',
    accent: 'Increase Value.',
    subtitle: 'Solar panels cut electricity costs by up to 90% while raising property value.',
  },
  {
    start: 0.72,
    end: 0.96,
    peak: 0.83,
    title: 'Clean Energy',
    accent: 'Starts Here',
    subtitle: 'Join thousands of homes already powered by the sun.',
  },
]

function getOpacity(progress, start, end, peak) {
  if (progress < start || progress > end) return 0
  if (progress < peak) {
    return (progress - start) / (peak - start)
  } else {
    return 1 - (progress - peak) / (end - peak)
  }
}

export default function OverlayText({ progressRef }) {
  const heroRef = useRef(null)
  const phaseRefs = useRef([])
  const rafRef = useRef(null)

  // Store refs for each phase container
  const setPhaseRef = (idx) => (el) => {
    phaseRefs.current[idx] = el
  }

  // RAF loop to update overlay text based on scroll progress — no React re-renders
  useEffect(() => {
    const animate = () => {
      const progress = progressRef.current || 0

      // Hero overlay animation: visible at start, smoothly fades out as scroll starts
      if (heroRef.current) {
        const heroOpacity = progress <= 0.08 ? 1 - progress / 0.08 : 0
        const heroTranslateY = (1 - heroOpacity) * -35
        heroRef.current.style.opacity = heroOpacity
        heroRef.current.style.transform = `translateY(${heroTranslateY}px)`
        heroRef.current.style.pointerEvents = heroOpacity > 0.1 ? 'auto' : 'none'
      }

      // Phases animation
      phases.forEach((phase, idx) => {
        const el = phaseRefs.current[idx]
        if (!el) return

        const opacity = getOpacity(progress, phase.start, phase.end, phase.peak)
        const translateY = (1 - opacity) * 30

        el.style.opacity = opacity
        el.style.transform = `translateY(${translateY}px)`
        el.style.pointerEvents = opacity > 0.1 ? 'auto' : 'none'
      })

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [progressRef])

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Hero Stage (Top of page / Start of animation) */}
      <div
        ref={heroRef}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 1.5rem',
          maxWidth: '900px',
          margin: '0 auto',
          willChange: 'opacity, transform',
        }}
      >
        {/* Badge */}
        <div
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
          <div
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#f5b942',
              boxShadow: '0 0 8px rgba(245, 185, 66, 0.6)',
            }}
          />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.8rem',
              fontWeight: 500,
              color: '#f5b942',
              letterSpacing: '0.05em',
            }}
          >
            Sureka Solar Energy
          </span>
        </div>

        {/* Headline */}
        <h1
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
          <span
            style={{
              background: 'linear-gradient(135deg, #f5b942 0%, #e8930c 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            with Solar
          </span>
        </h1>

        {/* Subtext */}
        <p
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
        </p>

        {/* Scroll Indicator */}
        <div
          onClick={() => {
            if (window.__lenis) {
              window.__lenis.scrollTo(window.innerHeight * 1.2, { duration: 1.2 })
            } else {
              window.scrollBy({ top: window.innerHeight * 1.2, behavior: 'smooth' })
            }
          }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            cursor: 'pointer',
            pointerEvents: 'auto',
          }}
          role="button"
          tabIndex={0}
          aria-label="Scroll down to animate"
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.75rem',
              fontWeight: 500,
              color: 'rgba(255,255,255,0.45)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              transition: 'color 0.2s ease',
            }}
          >
            Scroll to Transform
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={20} style={{ color: 'rgba(255,255,255,0.4)' }} />
          </motion.div>
          <div
            style={{
              width: '1px',
              height: '40px',
              background: 'linear-gradient(180deg, rgba(245,185,66,0.6) 0%, transparent 100%)',
            }}
          />
        </div>
      </div>

      {/* Scrollytelling Phases */}
      {phases.map((phase, idx) => (
        <div
          key={idx}
          ref={setPhaseRef(idx)}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0,
            transform: 'translateY(30px)',
            willChange: 'opacity, transform',
          }}
        >
          <div
            style={{
              textAlign: 'center',
              padding: '2.5rem 3rem',
              borderRadius: '20px',
              background: 'rgba(0, 0, 0, 0.45)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              maxWidth: '600px',
              width: '90%',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
            }}
          >
            <h2
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(1.5rem, 4vw, 3rem)',
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.95)',
                lineHeight: 1.15,
                marginBottom: '0.5rem',
                letterSpacing: '-0.02em',
              }}
            >
              {phase.title}{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #f5b942 0%, #e8930c 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {phase.accent}
              </span>
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 'clamp(0.85rem, 1.5vw, 1rem)',
                fontWeight: 300,
                color: 'rgba(255, 255, 255, 0.6)',
                lineHeight: 1.6,
                marginTop: '0.75rem',
              }}
            >
              {phase.subtitle}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
