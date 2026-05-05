import { useRef, useEffect, useMemo } from 'react'

const phases = [
  {
    start: 0.05,
    end: 0.25,
    peak: 0.15,
    title: 'Unused Roof',
    accent: '→ Energy Asset',
    subtitle: 'Every empty rooftop is a missed opportunity for clean power generation.',
  },
  {
    start: 0.35,
    end: 0.60,
    peak: 0.47,
    title: 'Reduce Bills.',
    accent: 'Increase Value.',
    subtitle: 'Solar panels cut electricity costs by up to 90% while raising property value.',
  },
  {
    start: 0.70,
    end: 0.92,
    peak: 0.80,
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
