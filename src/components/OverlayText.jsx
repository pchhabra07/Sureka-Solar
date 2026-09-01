import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Sparkles, TrendingDown, SunMedium } from 'lucide-react'

const phases = [
  {
    step: '01 / ROOFTOP POTENTIAL',
    icon: Sparkles,
    fadeInStart: 0.08,
    holdStart: 0.15,
    holdEnd: 0.35,
    fadeOutEnd: 0.42,
    align: 'left',
    title: 'Unused Roof',
    accent: '→ Energy Asset',
    subtitle: 'Every empty rooftop is a missed opportunity for clean power generation. Transform your space into an active powerhouse.',
  },
  {
    step: '02 / SAVINGS & VALUE',
    icon: TrendingDown,
    fadeInStart: 0.38,
    holdStart: 0.45,
    holdEnd: 0.65,
    fadeOutEnd: 0.72,
    align: 'right',
    title: 'Reduce Bills.',
    accent: 'Increase Value.',
    subtitle: 'Solar panels cut electricity costs by up to 90% from day one while significantly raising property resale value.',
  },
  {
    step: '03 / CLEAN ENERGY',
    icon: SunMedium,
    fadeInStart: 0.68,
    holdStart: 0.75,
    holdEnd: 0.94,
    fadeOutEnd: 0.99,
    align: 'left',
    title: 'Clean Energy',
    accent: 'Starts Here',
    subtitle: 'Join thousands of residential and commercial properties generating uninterrupted green power across India.',
  },
]

// Smooth fade in -> long solid hold plateau -> smooth fade out
function getOpacity(progress, fadeInStart, holdStart, holdEnd, fadeOutEnd) {
  if (progress < fadeInStart || progress > fadeOutEnd) return 0
  if (progress < holdStart) {
    return (progress - fadeInStart) / (holdStart - fadeInStart)
  }
  if (progress <= holdEnd) {
    return 1 // Full solid visibility hold
  }
  return 1 - (progress - holdEnd) / (fadeOutEnd - holdEnd)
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

      // Hero overlay animation: visible at start, smoothly fades out and floats up as scroll starts
      if (heroRef.current) {
        const heroOpacity = progress <= 0.07 ? 1 - progress / 0.07 : 0
        const heroTranslateY = (1 - heroOpacity) * -35
        heroRef.current.style.opacity = heroOpacity
        heroRef.current.style.transform = `translateY(${heroTranslateY}px)`
        heroRef.current.style.pointerEvents = heroOpacity > 0.1 ? 'auto' : 'none'
      }

      // Phases animation: Left / Right alternating slide + long hold
      phases.forEach((phase, idx) => {
        const el = phaseRefs.current[idx]
        if (!el) return

        const opacity = getOpacity(progress, phase.fadeInStart, phase.holdStart, phase.holdEnd, phase.fadeOutEnd)
        const isLeft = phase.align === 'left'
        const slideOffset = (1 - opacity) * (isLeft ? -40 : 40)
        const translateY = (1 - opacity) * 15

        el.style.opacity = opacity
        el.style.transform = `translate3d(${slideOffset}px, ${translateY}px, 0)`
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
            background: 'rgba(10, 10, 14, 0.8)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 184, 0, 0.4)',
            borderRadius: '999px',
            marginBottom: '2rem',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: '#FFB800',
              boxShadow: '0 0 10px #FFB800',
            }}
          />
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.8rem',
              fontWeight: 600,
              color: '#FFB800',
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
            textShadow: '0 4px 24px rgba(0, 0, 0, 0.85), 0 1px 4px rgba(0, 0, 0, 0.9)',
          }}
        >
          Power Your Roof
          <br />
          <span
            style={{
              color: '#FFB800',
              display: 'inline-block',
              textShadow: '0 4px 24px rgba(0, 0, 0, 0.95), 0 0 35px rgba(255, 184, 0, 0.5)',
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
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.92)',
            maxWidth: '550px',
            margin: '0 auto 3rem',
            lineHeight: 1.6,
            textShadow: '0 2px 16px rgba(0, 0, 0, 0.95)',
          }}
        >
          Turn unused rooftop space into a clean energy powerhouse.
          <br />
          Watch the transformation unfold.
        </p>

        {/* Scroll Indicator */}
        <div
          onClick={() => {
            const container = document.getElementById('scroll-animation-container')
            if (container) {
              const containerTop = container.offsetTop
              const scrollableHeight = container.offsetHeight - window.innerHeight
              const targetY = containerTop + 0.25 * scrollableHeight
              const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
              if (window.__lenis) {
                window.__lenis.scrollTo(targetY, { duration: 2.8, easing: easeInOutCubic })
              } else {
                window.scrollTo({ top: targetY, behavior: 'smooth' })
              }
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
              fontWeight: 600,
              color: 'rgba(255,255,255,0.85)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              transition: 'color 0.2s ease',
              textShadow: '0 2px 8px rgba(0,0,0,0.9)',
            }}
          >
            Scroll to Transform
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={20} style={{ color: '#FFB800', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.9))' }} />
          </motion.div>
          <div
            style={{
              width: '1px',
              height: '40px',
              background: 'linear-gradient(180deg, rgba(255,184,0,0.9) 0%, transparent 100%)',
            }}
          />
        </div>
      </div>

      {/* Scrollytelling Alternating Side Phases */}
      {phases.map((phase, idx) => {
        const IconComponent = phase.icon
        const isLeft = phase.align === 'left'

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: isLeft ? 'flex-start' : 'flex-end',
              padding: '0 clamp(1.5rem, 5vw, 6rem)',
              maxWidth: '1440px',
              margin: '0 auto',
              boxSizing: 'border-box',
              pointerEvents: 'none',
            }}
            className={`scrolly-phase-${phase.align}`}
          >
            <div
              ref={setPhaseRef(idx)}
              style={{
                opacity: 0,
                transform: `translate3d(${isLeft ? -40 : 40}px, 15px, 0)`,
                willChange: 'opacity, transform',
                maxWidth: '460px',
                width: '100%',
              }}
            >
              <div
                style={{
                  textAlign: 'left',
                  padding: 'clamp(1.75rem, 3vw, 2.25rem) clamp(1.75rem, 3vw, 2.5rem)',
                  borderRadius: '24px',
                  background: 'rgba(10, 10, 14, 0.82)',
                  backdropFilter: 'blur(24px)',
                  WebkitBackdropFilter: 'blur(24px)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 35px rgba(255, 184, 0, 0.1)',
                }}
              >
                {/* Step Badge */}
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '999px',
                    background: 'rgba(255, 184, 0, 0.15)',
                    border: '1px solid rgba(255, 184, 0, 0.35)',
                    marginBottom: '1rem',
                  }}
                >
                  <IconComponent size={13} style={{ color: '#FFB800' }} />
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      color: '#FFB800',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {phase.step}
                  </span>
                </div>

                {/* Title */}
                <h2
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 'clamp(1.6rem, 2.8vw, 2.35rem)',
                    fontWeight: 800,
                    color: '#ffffff',
                    lineHeight: 1.18,
                    marginBottom: '0.65rem',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {phase.title}{' '}
                  <span
                    style={{
                      color: '#FFB800',
                      display: 'inline-block',
                      textShadow: '0 0 20px rgba(255, 184, 0, 0.35)',
                    }}
                  >
                    {phase.accent}
                  </span>
                </h2>

                {/* Subtitle */}
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 'clamp(0.9rem, 1.2vw, 1.02rem)',
                    fontWeight: 400,
                    color: 'rgba(255, 255, 255, 0.82)',
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  {phase.subtitle}
                </p>
              </div>
            </div>
          </div>
        )
      })}

      <style>{`
        @media (max-width: 768px) {
          .scrolly-phase-left,
          .scrolly-phase-right {
            justify-content: center !important;
            padding: 0 1.25rem !important;
          }
        }
      `}</style>
    </div>
  )
}
