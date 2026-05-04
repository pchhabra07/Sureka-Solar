import { useEffect, useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { number: 5000, suffix: '+', label: 'Installations Completed' },
  { number: 120, suffix: ' MW+', label: 'Total Capacity Installed' },
  { number: 25, suffix: ' Years', label: 'Performance Warranty' },
  { number: 98, suffix: '%', label: 'Customer Satisfaction Rate' },
]

function CountUp({ end, suffix, duration = 2000, startCounting }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!startCounting) return
    let start = 0
    const increment = end / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) { setCount(end); clearInterval(timer) } else { setCount(Math.floor(start)) }
    }, 16)
    return () => clearInterval(timer)
  }, [end, duration, startCounting])

  return (
    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '2.5rem', fontWeight: 700, color: '#1565C0', lineHeight: 1 }}>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export default function StatsStrip() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <div ref={ref} style={{ background: 'linear-gradient(180deg, var(--color-surface) 0%, #FFFFFF 100%)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', padding: '3rem 1.5rem' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', textAlign: 'center' }} className="stats-grid">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: i * 0.1 }}>
            <CountUp end={stat.number} suffix={stat.suffix} startCounting={isInView} />
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem', fontWeight: 500 }}>{stat.label}</p>
          </motion.div>
        ))}
      </div>
      <style>{`
        @media (max-width: 768px) { .stats-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 2rem 1rem !important; } }
        @media (max-width: 480px) { .stats-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  )
}
