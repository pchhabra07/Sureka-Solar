import { useEffect, useRef, useState, useCallback } from 'react'

const FRAME_START = 21
const FRAME_END = 240
const TOTAL_FRAMES = FRAME_END - FRAME_START + 1 // 220 frames
const SCROLL_HEIGHT_MULTIPLIER = 6.5 // 650vh scroll distance for comfortable reading

function getFramePath(index) {
  const frameNum = FRAME_START + index
  return `/frames/ezgif-frame-${String(frameNum).padStart(3, '0')}.jpg`
}

function lerp(start, end, factor) {
  return start + (end - start) * factor
}

export default function ScrollAnimationCanvas({ children, onProgressChange }) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const framesRef = useRef([])
  const currentFrameRef = useRef(0)
  const targetFrameRef = useRef(0)
  const rafRef = useRef(null)
  const progressRef = useRef(0)
  const onProgressChangeRef = useRef(onProgressChange)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  // Keep callback ref fresh without re-triggering effects
  useEffect(() => {
    onProgressChangeRef.current = onProgressChange
  }, [onProgressChange])

  // Preload all frames
  useEffect(() => {
    let cancelled = false
    const isMobile = window.innerWidth <= 768
    const step = isMobile ? 2 : 1
    const frameIndices = []

    for (let i = 0; i < TOTAL_FRAMES; i += step) {
      frameIndices.push(i)
    }

    const images = new Array(frameIndices.length)
    let loaded = 0

    const loadFrame = (arrayIdx, frameIdx) => {
      return new Promise((resolve) => {
        const img = new Image()
        img.onload = () => {
          if (!cancelled) {
            images[arrayIdx] = img
            loaded++
            setLoadingProgress(Math.round((loaded / frameIndices.length) * 100))
          }
          resolve()
        }
        img.onerror = () => {
          resolve()
        }
        img.src = getFramePath(frameIdx)
      })
    }

    // Load in batches of 15 for faster loading
    const loadAll = async () => {
      const batchSize = 15
      for (let i = 0; i < frameIndices.length; i += batchSize) {
        if (cancelled) break
        const batch = frameIndices.slice(i, i + batchSize)
        await Promise.all(
          batch.map((frameIdx, batchIdx) => loadFrame(i + batchIdx, frameIdx))
        )
      }
      if (!cancelled) {
        framesRef.current = images.filter(Boolean)
        setIsLoaded(true)
      }
    }

    loadAll()

    return () => {
      cancelled = true
    }
  }, [])

  // Draw a specific frame to canvas
  const drawFrame = useCallback((frameIndex) => {
    const canvas = canvasRef.current
    const frames = framesRef.current
    if (!canvas || !frames.length) return

    const ctx = canvas.getContext('2d')
    const idx = Math.max(0, Math.min(frames.length - 1, Math.round(frameIndex)))
    const img = frames[idx]
    if (!img) return

    const cw = canvas.width
    const ch = canvas.height

    // Cover-fit: fill canvas while preserving aspect ratio
    const imgRatio = img.naturalWidth / img.naturalHeight
    const canvasRatio = cw / ch

    let drawWidth, drawHeight, dx, dy

    if (canvasRatio > imgRatio) {
      drawWidth = cw
      drawHeight = cw / imgRatio
      dx = 0
      dy = (ch - drawHeight) / 2
    } else {
      drawHeight = ch
      drawWidth = ch * imgRatio
      dx = (cw - drawWidth) / 2
      dy = 0
    }

    ctx.clearRect(0, 0, cw, ch)
    ctx.drawImage(img, dx, dy, drawWidth, drawHeight)
  }, [])

  // Resize canvas to match viewport
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio, 2)
    const w = window.innerWidth
    const h = window.innerHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = w + 'px'
    canvas.style.height = h + 'px'
  }, [])

  // Animation loop
  useEffect(() => {
    if (!isLoaded) return

    resizeCanvas()
    drawFrame(0)

    const handleResize = () => {
      resizeCanvas()
      drawFrame(currentFrameRef.current)
    }
    window.addEventListener('resize', handleResize)

    const MILESTONES = [0, 0.25, 0.55, 0.85, 1.0]
    let snapTimeout = null
    let lastScrollY = window.scrollY
    let isProgrammatic = false

    // Smooth sinusoidal easeInOut: gentlest peak velocity (1.57x) to keep 24-30fps evenly distributed without sudden acceleration
    const easeInOutSine = (t) => (1 - Math.cos(Math.PI * t)) / 2

    // Calculates cinema-smooth duration (~22-24fps human eye persistence) based on exact frame count
    const calculateDuration = (fromP, toP) => {
      const frameDelta = Math.abs(toP - fromP) * (TOTAL_FRAMES - 1)
      const targetFps = 22 // 22 frames per second average across the ease curve
      const duration = frameDelta / targetFps
      return Math.max(1.7, Math.min(3.0, duration))
    }

    // Scroll handler — uses refs only, no state updates
    const handleScroll = () => {
      const container = containerRef.current
      if (!container) return

      const currentScrollY = window.scrollY
      const deltaY = currentScrollY - lastScrollY
      lastScrollY = currentScrollY

      const rect = container.getBoundingClientRect()
      const scrollableHeight = container.offsetHeight - window.innerHeight
      const scrolled = -rect.top
      const fraction = Math.max(0, Math.min(1, scrolled / scrollableHeight))

      progressRef.current = fraction
      targetFrameRef.current = fraction * (framesRef.current.length - 1)

      // Notify parent via ref (avoids re-render dependency)
      if (onProgressChangeRef.current) {
        onProgressChangeRef.current(fraction)
      }

      // Milestone auto-snap when scrolling inside the scrollytelling section
      if (scrolled >= 0 && scrolled <= scrollableHeight) {
        if (snapTimeout) clearTimeout(snapTimeout)

        snapTimeout = setTimeout(() => {
          if (isProgrammatic) {
            isProgrammatic = false
            return
          }

          const currentP = progressRef.current
          const closestMilestone = MILESTONES.reduce((prev, curr) =>
            Math.abs(curr - currentP) < Math.abs(prev - currentP) ? curr : prev
          )

          if (Math.abs(currentP - closestMilestone) < 0.02) {
            return
          }

          // Determine target milestone based on scroll direction
          let targetMilestone = closestMilestone
          for (let i = 0; i < MILESTONES.length - 1; i++) {
            const mLow = MILESTONES[i]
            const mHigh = MILESTONES[i + 1]
            if (currentP >= mLow && currentP <= mHigh) {
              const span = mHigh - mLow
              const relPos = (currentP - mLow) / span
              if (deltaY > 0) {
                // Scrolling down: if moved > 8% toward next milestone, snap forward
                targetMilestone = relPos > 0.08 ? mHigh : mLow
              } else if (deltaY < 0) {
                // Scrolling up: if moved > 8% backward, snap backward
                targetMilestone = relPos < 0.92 ? mLow : mHigh
              }
              break
            }
          }

          const duration = calculateDuration(currentP, targetMilestone)
          const containerTop = container.offsetTop
          const targetY = containerTop + targetMilestone * scrollableHeight

          isProgrammatic = true
          if (window.__lenis) {
            window.__lenis.scrollTo(targetY, {
              duration: duration,
              easing: easeInOutSine,
              onComplete: () => {
                isProgrammatic = false
              },
            })
          } else {
            window.scrollTo({ top: targetY, behavior: 'smooth' })
            setTimeout(() => {
              isProgrammatic = false
            }, duration * 1000)
          }
        }, 90)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Check reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // RAF animation loop with lerp
    const animate = () => {
      if (prefersReducedMotion) {
        currentFrameRef.current = targetFrameRef.current
      } else {
        currentFrameRef.current = lerp(
          currentFrameRef.current,
          targetFrameRef.current,
          0.18
        )
      }

      drawFrame(currentFrameRef.current)
      rafRef.current = requestAnimationFrame(animate)
    }

    handleScroll()
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      if (snapTimeout) clearTimeout(snapTimeout)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [isLoaded, drawFrame, resizeCanvas])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        height: `${SCROLL_HEIGHT_MULTIPLIER * 100}vh`,
      }}
      id="scroll-animation-container"
    >
      {/* Loading overlay */}
      {!isLoaded && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#0a0a0a',
          }}
        >
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.85rem',
            fontWeight: 500,
            color: 'rgba(255,255,255,0.6)',
            marginBottom: '1.5rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}>
            Loading Experience
          </div>
          <div style={{
            width: '200px',
            height: '3px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '4px',
            overflow: 'hidden',
          }}>
            <div style={{
              width: `${loadingProgress}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #f5b942, #e8930c)',
              borderRadius: '4px',
              transition: 'width 0.3s ease',
            }} />
          </div>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '2rem',
            fontWeight: 700,
            color: '#f5b942',
            marginTop: '1rem',
          }}>
            {loadingProgress}%
          </div>
        </div>
      )}

      {/* Sticky canvas wrapper */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          width: '100%',
          height: '100vh',
          overflow: 'hidden',
          background: '#0a0a0a',
          backgroundImage: 'url(/frames/ezgif-frame-021.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'block',
            width: '100%',
            height: '100%',
            zIndex: 1,
          }}
          aria-label="Solar panel installation animation controlled by scroll"
          role="img"
        />

        {/* Children (overlay text) rendered on top */}
        <div style={{ position: 'relative', zIndex: 3, width: '100%', height: '100%' }}>
          {children}
        </div>
      </div>
    </div>
  )
}
