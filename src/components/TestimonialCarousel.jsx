import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  { name: 'Rajesh Sharma', city: 'Gurugram', rating: 5, quote: 'Sureka Energies transformed our home energy costs. The installation was done in just 3 days, and our electricity bill dropped by 85%.' },
  { name: 'Priya Mehta', city: 'Pune', rating: 5, quote: 'We chose Sureka Energies for our 50 kW commercial rooftop project. From site assessment to commissioning, everything was seamless.' },
  { name: 'Vikram Choudhary', city: 'Jaipur', rating: 5, quote: 'The financing options made solar accessible for us. Zero upfront cost and we started saving from month one.' },
  { name: 'Ananya Krishnan', city: 'Bengaluru', rating: 4, quote: 'Impressed by the net metering consultation service. Sureka Energies handled all the paperwork with BESCOM efficiently.' },
  { name: 'Suresh Patel', city: 'Ahmedabad', rating: 5, quote: 'Our off-grid farmhouse system works flawlessly even during Gujarat summers. Reliable battery backup for over 2 years.' },
]

function StarRating({ rating }) {
  return (
    <div style={{ display: 'flex', gap: '2px' }}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={13} fill={i < rating ? '#F59E0B' : 'transparent'} color={i < rating ? '#F59E0B' : '#D1D5DB'} />
      ))}
    </div>
  )
}

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: '-100px' })

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [isPaused])

  return (
    <div ref={containerRef}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Centered card track — smaller rectangular cards */}
        <div style={{ maxWidth: '960px', margin: '0 auto', overflow: 'hidden' }}>
          <div
            style={{
              display: 'flex',
              gap: '1.25rem',
              transform: `translateX(-${currentIndex * (320 + 20)}px)`,
              transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
              padding: '0.5rem 0',
            }}
          >
            {[...testimonials, ...testimonials].map((t, i) => (
              <div
                key={i}
                style={{
                  minWidth: '300px',
                  maxWidth: '300px',
                  flexShrink: 0,
                  background: '#FFFFFF',
                  border: '1px solid var(--color-border)',
                  borderRadius: '14px',
                  padding: '1.5rem',
                  position: 'relative',
                  transition: 'box-shadow 0.3s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(21,101,192,0.08)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
              >
                <Quote size={20} style={{ color: 'rgba(21,101,192,0.1)', position: 'absolute', top: '1rem', right: '1rem' }} />
                <StarRating rating={t.rating} />
                <p style={{
                  fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.7,
                  marginTop: '0.75rem', marginBottom: '1rem',
                  display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                }}>
                  "{t.quote}"
                </p>
                <div>
                  <p style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{t.name}</p>
                  <p style={{ fontSize: '0.75rem', color: '#1565C0', marginTop: '0.15rem' }}>{t.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setCurrentIndex(i)}
              style={{
                width: currentIndex === i ? '24px' : '8px', height: '8px', borderRadius: '4px',
                background: currentIndex === i ? '#1565C0' : 'rgba(21,101,192,0.15)',
                border: 'none', transition: 'all 0.3s ease', padding: 0,
              }}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
