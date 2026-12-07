import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { springValue } from 'framer-motion'
import '../styles/tour.css'

const film = '/house/rooftop-scroll-'
const portraitFilm = '/house/rooftop-portrait-'
const portraitQuery = '(orientation: portrait)'
const compactQuery = '(max-width: 760px)'
const frameDuration = 1 / 24
const scrubSpring = { stiffness: 520, damping: 25, mass: 1, restDelta: 0.0003, restSpeed: 0.005 }
const maxTrail = 0.15

export default function SolarTour() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const videoRef = useRef(null)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    const video = videoRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const portrait = window.matchMedia(portraitQuery)
    const compact = window.matchMedia(compactQuery)
    const scrub = springValue(0, scrubSpring)
    let animation = 0
    let progress = 0
    let target = null
    let active = false
    let landed = false
    let lastPhase = 0

    function seek() {
      if (!active || video.seeking || video.readyState < 2 || !Number.isFinite(video.duration)) return
      const lastFrame = Math.max(0, Math.round(video.duration / frameDuration) - 1)
      const springFrame = progress * lastFrame
      const targetFrame = (target ?? progress) * lastFrame
      // Tiny oscillations around a rounding boundary should hold the settled frame.
      const frame = Math.abs(springFrame - targetFrame) < 0.3 ? targetFrame : springFrame
      const time = Math.round(frame) * frameDuration
      if (Math.abs(video.currentTime - time) > frameDuration / 2) video.currentTime = time
    }

    const unsubscribe = scrub.on('change', value => {
      if (!active) return
      progress = Math.min(1, Math.max(0, value))
      stage.style.setProperty('--travel', progress.toFixed(4))
      seek()
    })

    function measure(immediate = false) {
      if (!active) return
      const bounds = section.getBoundingClientRect()
      const distance = bounds.height - stage.offsetHeight
      const top = parseFloat(getComputedStyle(stage).top) || 0
      const next = Math.min(1, Math.max(0, (top - bounds.top) / Math.max(1, distance)))
      if (next === target && !immediate) return
      target = next
      // Captions follow the reader's position so a rebound cannot retrigger them.
      const nextPhase = next >= 0.63 ? 1 : 0
      if (nextPhase !== lastPhase) { lastPhase = nextPhase; setPhase(nextPhase) }
      if (immediate || bounds.bottom <= top || bounds.top >= window.innerHeight) {
        scrub.jump(next)
      } else {
        // Keep a large scrollbar drag close to its destination.
        const gap = next - scrub.get()
        if (Math.abs(gap) > maxTrail) scrub.jump(next - Math.sign(gap) * maxTrail)
        scrub.set(next)
      }
    }

    function schedule() {
      if (active && !animation) animation = requestAnimationFrame(() => {
        animation = 0
        measure()
      })
    }

    function syncPosition() { measure(true) }

    function mediaReady() {
      if (!active) return
      if (!landed) { landed = true; stage.dataset.ready = 'true' }
      seek()
    }

    function configure() {
      active = !motion.matches
      const family = portrait.matches ? portraitFilm : film
      const resolution = compact.matches || navigator.connection?.saveData ? '720' : '1080'
      const source = family + resolution + '.mp4'
      if (active && video.getAttribute('src') === source) {
        syncPosition()
        return
      }
      landed = false
      delete stage.dataset.ready
      stage.classList.remove('film-unavailable')
      if (active) {
        video.src = source
        syncPosition()
      } else {
        scrub.jump(0)
        progress = 0
        video.removeAttribute('src')
        video.load()
        stage.style.removeProperty('--travel')
        lastPhase = 0
        setPhase(0)
      }
    }

    function failed() {
      if (!active) return
      active = false
      scrub.jump(0)
      stage.style.removeProperty('--travel')
      setPhase(0)
      delete stage.dataset.ready
      stage.classList.add('film-unavailable')
    }

    video.addEventListener('loadeddata', mediaReady)
    video.addEventListener('canplay', mediaReady)
    video.addEventListener('seeked', seek)
    video.addEventListener('error', failed)
    window.addEventListener('scroll', schedule, { passive: true })
    document.addEventListener('visibilitychange', syncPosition)
    const resize = new ResizeObserver(syncPosition)
    resize.observe(section)
    resize.observe(stage)
    motion.addEventListener('change', configure)
    portrait.addEventListener('change', configure)
    compact.addEventListener('change', configure)
    configure()
    return () => {
      active = false
      cancelAnimationFrame(animation)
      unsubscribe()
      scrub.destroy()
      resize.disconnect()
      document.removeEventListener('visibilitychange', syncPosition)
      window.removeEventListener('scroll', schedule)
      motion.removeEventListener('change', configure)
      portrait.removeEventListener('change', configure)
      compact.removeEventListener('change', configure)
      video.removeEventListener('loadeddata', mediaReady)
      video.removeEventListener('canplay', mediaReady)
      video.removeEventListener('seeked', seek)
      video.removeEventListener('error', failed)
      video.removeAttribute('src')
      video.load()
    }
  }, [])

  return <section ref={sectionRef} className="rooftop-story" aria-labelledby="rooftop-heading">
    <div ref={stageRef} className="rooftop-stage">
      <picture>
        <source media={portraitQuery + ' and ' + compactQuery} srcSet={portraitFilm + '720.webp'} />
        <source media={portraitQuery} srcSet={portraitFilm + '1080.webp'} />
        <source media={compactQuery} srcSet={film + '720.webp'} />
        <img className="rooftop-visual" src={film + '1080.webp'} width="1920" height="1080" alt="A home with rooftop solar panels and a wall-mounted inverter beside the entrance." fetchPriority="high" />
      </picture>
      <video ref={videoRef} className="rooftop-visual rooftop-motion" muted playsInline preload="auto" disablePictureInPicture aria-hidden="true" tabIndex={-1} />
      <div className="rooftop-scrim" />
      <div className="shell rooftop-layout">
        <div className="rooftop-title">
          <h1 id="rooftop-heading">Solar starts <em>at home.</em></h1>
          <Link className="film-cta" to="/contact">Plan my installation <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="rooftop-caption">
          <div className="rooftop-cue"><ArrowDown size={15} aria-hidden="true" /> {phase === 0 ? 'Scroll to explore' : 'Continue scrolling'}</div>
          <div className="rooftop-meter" aria-hidden="true"><span /></div>
          <p className="rooftop-step" key={phase}>{phase === 0 ? 'Rooftop panels turn sunlight into electricity.' : 'The inverter converts DC to AC for the home.'}</p>
          <p className="rooftop-summary">Rooftop panels generate direct current. The inverter converts it to AC for the home.</p>
        </div>
        <a className="story-skip" href="#installations">Skip to installations <ArrowDown size={14} aria-hidden="true" /></a>
      </div>
    </div>
  </section>
}
