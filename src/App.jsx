import React, { Suspense, lazy, useState, useEffect, useCallback } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SplashScreen from './components/SplashScreen'
import { SmoothScrollProvider } from './components/SmoothScroll'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const News = lazy(() => import('./pages/News'))

function PageLoader() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
    }}>
      <div style={{
        width: 40,
        height: 40,
        border: '3px solid rgba(20, 184, 158, 0.2)',
        borderTopColor: '#00D4AA',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

function CustomCursor() {
  const moveCursor = useCallback((e) => {
    const cursor = document.getElementById('custom-cursor')
    if (!cursor) return
    cursor.style.left = e.clientX + 'px'
    cursor.style.top = e.clientY + 'px'
    cursor.classList.add('visible')
  }, [])

  const handleHoverStart = useCallback(() => {
    const cursor = document.getElementById('custom-cursor')
    if (cursor) cursor.classList.add('hovering')
  }, [])

  const handleHoverEnd = useCallback(() => {
    const cursor = document.getElementById('custom-cursor')
    if (cursor) cursor.classList.remove('hovering')
  }, [])

  useEffect(() => {
    // Only on desktop
    if (window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('mousemove', moveCursor)

      const addHoverListeners = () => {
        document.querySelectorAll('a, button, input, textarea, select, [role="button"]').forEach(el => {
          el.addEventListener('mouseenter', handleHoverStart)
          el.addEventListener('mouseleave', handleHoverEnd)
        })
      }

      addHoverListeners()
      const observer = new MutationObserver(addHoverListeners)
      observer.observe(document.body, { childList: true, subtree: true })

      return () => {
        window.removeEventListener('mousemove', moveCursor)
        observer.disconnect()
      }
    }
  }, [moveCursor, handleHoverStart, handleHoverEnd])

  if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
    return null
  }

  return <div id="custom-cursor" />
}

export default function App() {
  const location = useLocation()
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    // Scroll to top on route change
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname])

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      {showSplash ? (
        <SplashScreen onComplete={() => setShowSplash(false)} />
      ) : (
        <>
          <Navbar />
          <main>
            <AnimatePresence mode="wait">
              <Suspense fallback={<PageLoader />}>
                <Routes location={location} key={location.pathname}>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/news" element={<News />} />
                </Routes>
              </Suspense>
            </AnimatePresence>
          </main>
          <Footer />
        </>
      )}
    </SmoothScrollProvider>
  )
}
