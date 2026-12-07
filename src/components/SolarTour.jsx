import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { springValue } from 'framer-motion'
import { createScrubFrames } from '../tour/scrubFrames'
import '../styles/tour.css'

const film = '/house/rooftop-scroll-'
const portraitFilm = '/house/rooftop-portrait-'
const portraitQuery = '(orientation: portrait)'
const compactQuery = '(max-width: 760px)'
const frameDuration = 1 / 24
const scrubSpring = { stiffness: 230, damping: 18, mass: 1, restDelta: 0.0003, restSpeed: 0.005 }
// Scroll positions for each eighth of the source film, weighted by the
// observed frame-to-frame movement. The quicker garden approach gets more room.
const portraitStops = [0, .14, .30, .47, .62, .74, .84, .93, 1]
const landscapeStops = [0, .10, .22, .35, .48, .62, .75, .88, 1]

function filmPosition(scroll, stops) {
  // Finish just before the sticky stage releases, leaving room for the spring.
  const p = Math.min(1, Math.max(0, scroll / .93))
  const segment = stops.findIndex((end, i) => i > 0 && p <= end) - 1
  const local = (p - stops[segment]) / (stops[segment + 1] - stops[segment])
  let t = (segment + local) / 8
  // Match the incoming slope and bring camera speed to zero at the last frame.
  if (t > .90) {
    const remaining = (1 - t) / .10
    t = 1 - .10 * remaining * remaining * (2 - remaining)
  }
  return t
}

export default function SolarTour() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    const video = videoRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const portrait = window.matchMedia(portraitQuery)
    const compact = window.matchMedia(compactQuery)
    const scrub = springValue(0, scrubSpring)
    let frames = null
    let sourceKey = ''
    let animation = 0
    let progress = 0
    let target = null
    let active = false
    let landed = false
    let lastPhase = 0

    function seek() {
      if (frames) { frames.seek(progress); return }
      if (!active || video.seeking || video.readyState < 1 || !Number.isFinite(video.duration)) return
      const lastFrame = Math.max(0, Math.round(video.duration / frameDuration) - 1)
      const springFrame = progress * lastFrame
      const targetFrame = filmPosition(target ?? 0, portrait.matches ? portraitStops : landscapeStops) * lastFrame
      // Tiny oscillations around a rounding boundary should hold the settled frame.
      const frame = Math.abs(springFrame - targetFrame) < 0.3 ? targetFrame : springFrame
      const time = Math.round(frame) * frameDuration
      if (Math.abs(video.currentTime - time) > frameDuration / 2) video.currentTime = time
    }

    function renderProgress(value) {
      if (!active) return
      progress = filmPosition(value, portrait.matches ? portraitStops : landscapeStops)
      stage.style.setProperty('--travel', progress.toFixed(4))
      seek()
    }
    const unsubscribe = scrub.on('change', renderProgress)

    function measure(immediate = false) {
      if (!active) return
      const bounds = section.getBoundingClientRect()
      const distance = bounds.height - stage.offsetHeight
      const top = parseFloat(getComputedStyle(stage).top) || 0
      const next = Math.min(1, Math.max(0, (top - bounds.top) / Math.max(1, distance)))
      if (next === target && !immediate) return
      target = next
      // Captions follow the reader's position so a rebound cannot retrigger them.
      const nextPhase = filmPosition(next, portrait.matches ? portraitStops : landscapeStops) >= (portrait.matches ? .48 : .63) ? 1 : 0
      if (nextPhase !== lastPhase) { lastPhase = nextPhase; setPhase(nextPhase) }
      if (immediate || bounds.bottom <= top || bounds.top >= window.innerHeight) {
        scrub.jump(next)
      } else {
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
      const useFrames = navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches
      const key = active ? (useFrames ? family : source) : 'still'
      if (key === sourceKey) return
      sourceKey = key
      frames?.dispose()
      frames = null
      delete stage.dataset.frames
      landed = false
      delete stage.dataset.ready
      stage.classList.remove('film-unavailable')
      if (active) {
        if (useFrames) {
          stage.dataset.frames = 'true'
          frames = createScrubFrames(canvasRef.current, portrait.matches, () => { stage.dataset.ready = 'true' }, failed)
        } else video.src = source
        syncPosition()
        renderProgress(scrub.get())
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
      frames?.dispose()
      frames = null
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
    const resize = new ResizeObserver(schedule)
    resize.observe(section)
    resize.observe(stage)
    motion.addEventListener('change', configure)
    portrait.addEventListener('change', configure)
    compact.addEventListener('change', configure)
    configure()
    return () => {
      active = false
      cancelAnimationFrame(animation)
      frames?.dispose()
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
      <canvas ref={canvasRef} className="rooftop-visual rooftop-frames" aria-hidden="true" />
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
