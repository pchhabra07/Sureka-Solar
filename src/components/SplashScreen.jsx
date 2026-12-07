import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100000,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#FFFFFF',
          }}
        >
          <div style={{
            position: 'absolute',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(21,101,192,0.08) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }} />

          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', alignItems: 'center', gap: '1rem', position: 'relative' }}
          >
            <motion.svg
              width="48" height="48" viewBox="0 0 48 48" fill="none"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <circle cx="24" cy="24" r="10" fill="url(#splash-grad)" />
              <path d="M24 4 L24 10" stroke="#1565C0" strokeWidth="2" strokeLinecap="round" />
              <path d="M24 38 L24 44" stroke="#1565C0" strokeWidth="2" strokeLinecap="round" />
              <path d="M4 24 L10 24" stroke="#1565C0" strokeWidth="2" strokeLinecap="round" />
              <path d="M38 24 L44 24" stroke="#1565C0" strokeWidth="2" strokeLinecap="round" />
              <path d="M9.86 9.86 L14.1 14.1" stroke="#0D9668" strokeWidth="2" strokeLinecap="round" />
              <path d="M33.9 33.9 L38.14 38.14" stroke="#0D9668" strokeWidth="2" strokeLinecap="round" />
              <path d="M9.86 38.14 L14.1 33.9" stroke="#0D9668" strokeWidth="2" strokeLinecap="round" />
              <path d="M33.9 14.1 L38.14 9.86" stroke="#0D9668" strokeWidth="2" strokeLinecap="round" />
              <defs>
                <radialGradient id="splash-grad" cx="0.3" cy="0.3" r="0.7">
                  <stop offset="0%" stopColor="#42A5F5" />
                  <stop offset="100%" stopColor="#1565C0" />
                </radialGradient>
              </defs>
            </motion.svg>
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '2rem', fontWeight: 600, color: '#0F1D2F', letterSpacing: '-0.02em' }}
            >
              Sureka Energies
            </motion.span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            style={{ marginTop: '1rem', fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', color: '#5B7A99', letterSpacing: '0.1em', textTransform: 'uppercase', position: 'relative' }}
          >
            Powering Tomorrow, Today
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
