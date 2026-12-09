import { springValue } from 'framer-motion'
import { createScrubFrames } from './scrubFrames'

const frameDuration = 1 / 24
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

export function startTour({ section, stage, video, canvas, source, portrait, useFrames, initialScrollY, setPhase, onFailure }) {
  const scrub = springValue(0, { stiffness: 230, damping: 18, mass: 1, restDelta: 0.0003, restSpeed: 0.005 })
  let frames = null
  let animation = 0
  let progress = 0
  let target = null
  let active = true
  let landed = false
  let lastPhase = 0

  function seek() {
    if (frames) { frames.seek(progress); return }
    if (!active || video.seeking || video.readyState < 1 || !Number.isFinite(video.duration)) return
    const lastFrame = Math.max(0, Math.round(video.duration / frameDuration) - 1)
    const springFrame = progress * lastFrame
    const targetFrame = filmPosition(target ?? 0, portrait ? portraitStops : landscapeStops) * lastFrame
    // Tiny oscillations around a rounding boundary should hold the settled frame.
    const frame = Math.abs(springFrame - targetFrame) < 0.3 ? targetFrame : springFrame
    const time = Math.round(frame) * frameDuration
    if (Math.abs(video.currentTime - time) > frameDuration / 2) video.currentTime = time
  }

  function renderProgress(value) {
    if (!active) return
    progress = filmPosition(value, portrait ? portraitStops : landscapeStops)
    stage.style.setProperty('--travel', progress.toFixed(4))
    seek()
  }
  const unsubscribe = scrub.on('change', renderProgress)

  function measure(immediate = false) {
    if (!active) return
    const bounds = section.getBoundingClientRect()
    const distance = Math.max(1, bounds.height - stage.offsetHeight)
    const top = parseFloat(getComputedStyle(stage).top) || 0
    const next = Math.min(1, Math.max(0, (top - bounds.top) / distance))
    if (target === null) {
      // Start the first gesture where it began, even if the player loaded mid-scroll.
      const start = (top - bounds.top + initialScrollY - window.scrollY) / distance
      scrub.jump(Math.min(1, Math.max(0, start)))
    }
    if (next === target && !immediate) return
    target = next
    // Captions follow the reader's position so a rebound cannot retrigger them.
    const nextPhase = filmPosition(next, portrait ? portraitStops : landscapeStops) >= (portrait ? .48 : .63) ? 1 : 0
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

  function failed() {
    if (!active) return
    active = false
    frames?.dispose()
    frames = null
    scrub.jump(0)
    stage.style.removeProperty('--travel')
    setPhase(0)
    delete stage.dataset.ready
    onFailure()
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
  if (useFrames) {
    stage.dataset.frames = 'true'
    frames = createScrubFrames(canvas, portrait, visible => stage.toggleAttribute('data-ready', visible), failed)
  } else {
    video.preload = 'auto'
    video.src = source
    video.load()
  }
  measure()
  renderProgress(scrub.get())
  return () => {
    active = false
    cancelAnimationFrame(animation)
    frames?.dispose()
    unsubscribe()
    scrub.destroy()
    resize.disconnect()
    document.removeEventListener('visibilitychange', syncPosition)
    window.removeEventListener('scroll', schedule)
    video.removeEventListener('loadeddata', mediaReady)
    video.removeEventListener('canplay', mediaReady)
    video.removeEventListener('seeked', seek)
    video.removeEventListener('error', failed)
    if (video.hasAttribute('src')) { video.removeAttribute('src'); video.load() }
    delete stage.dataset.ready
    delete stage.dataset.frames
    stage.style.removeProperty('--travel')
  }
}
