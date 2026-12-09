import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import '../styles/tour.css'

const film = '/house/rooftop-scroll-'
const portraitFilm = '/house/rooftop-portrait-'
const portraitQuery = '(orientation: portrait)'
const compactQuery = '(max-width: 760px)'
export default function SolarTour() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const portrait = window.matchMedia(portraitQuery)
    const compact = window.matchMedia(compactQuery)
    const reducedData = window.matchMedia('(prefers-reduced-data: reduce)')
    const connection = navigator.connection
    let dispose
    let generation = 0
    let started = false
    let settings
    let lastScrollY = window.scrollY

    function configure() {
      const enabled = !motion.matches && !reducedData.matches && !connection?.saveData
      const next = [enabled, portrait.matches, compact.matches].join('/')
      if (next === settings) return
      settings = next
      generation++
      dispose?.()
      dispose = undefined
      started = false
      setPhase(0)
      stage.classList.toggle('film-unavailable', !enabled)
    }

    async function startOnIntent(event) {
      const initialScrollY = lastScrollY
      const scrollingDown = window.scrollY > lastScrollY
      lastScrollY = window.scrollY
      if (started || stage.classList.contains('film-unavailable')) return
      // Passing through the hero on the way to services should not start a media download.
      if (scrollingDown && document.activeElement?.id === 'installations') return
      const bounds = section.getBoundingClientRect()
      if (event.type === 'touchstart') {
        if (event.target.closest('a, button') || event.touches.length !== 1) return
      } else if (window.scrollY === 0) return
      if (bounds.top >= window.innerHeight || bounds.bottom <= (parseFloat(getComputedStyle(stage).top) || 0) + 1) return
      started = true
      const current = generation
      try {
        const useFrames = compact.matches || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches
        const { startTour } = await import('../tour/startTour')
        if (current !== generation) return
        dispose = startTour({
          section, stage, video: videoRef.current, canvas: canvasRef.current,
          source: (portrait.matches ? portraitFilm : film) + (compact.matches ? '720' : '1080') + '.mp4',
          portrait: portrait.matches, useFrames, initialScrollY, setPhase,
          onFailure: () => stage.classList.add('film-unavailable'),
        })
      } catch {
        if (current === generation) stage.classList.add('film-unavailable')
      }
    }

    configure()
    const preferences = [motion, reducedData, portrait, compact, connection].filter(Boolean)
    for (const pref of preferences) pref.addEventListener('change', configure)
    window.addEventListener('scroll', startOnIntent, { passive: true })
    section.addEventListener('touchstart', startOnIntent, { passive: true })
    return () => {
      generation++
      window.removeEventListener('scroll', startOnIntent)
      section.removeEventListener('touchstart', startOnIntent)
      for (const pref of preferences) pref.removeEventListener('change', configure)
      dispose?.()
    }
  }, [])

  return <section ref={sectionRef} className="rooftop-story" aria-labelledby="rooftop-heading">
    <div ref={stageRef} className="rooftop-stage film-unavailable">
      <picture>
        <source media={portraitQuery + ' and ' + compactQuery} srcSet={portraitFilm + '720.webp'} />
        <source media={portraitQuery} srcSet={portraitFilm + '1080.webp'} />
        <source media={compactQuery} srcSet={film + '720.webp'} />
        <img className="rooftop-visual" src={film + '1080.webp'} width="1920" height="1080" alt="A home with rooftop solar panels and a wall-mounted inverter beside the entrance." fetchPriority="high" />
      </picture>
      <video ref={videoRef} className="rooftop-visual rooftop-motion" muted playsInline preload="none" disablePictureInPicture aria-hidden="true" tabIndex={-1} />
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
        <a className="story-skip" href="#installations">See solar services <ArrowDown size={14} aria-hidden="true" /></a>
      </div>
    </div>
  </section>
}
