// Keep a small decoded window around the playhead. An old network response can
// help fill a gap, but must never pull the image away from the current target.
export function createScrubFrames(canvas, portrait, onReady, onError) {
  const family = portrait ? 'portrait' : 'scroll'
  const count = portrait ? 96 : 64
  const images = new Map()
  const pending = new Set()
  const missing = new Set()
  const context = canvas.getContext('2d', { alpha: false })
  canvas.width = portrait ? 720 : 1280
  canvas.height = portrait ? 1280 : 720
  let alive = true
  let target = 0
  let shown = -1
  let direction = 1

  function paint() {
    let best = shown
    for (const index of images.keys()) {
      if (best < 0 || Math.abs(index - target) < Math.abs(best - target)) best = index
    }
    if (best < 0 || best === shown) return
    context.drawImage(images.get(best), 0, 0, canvas.width, canvas.height)
    shown = best
    onReady()
  }

  function fill() {
    const offsets = [0, 1, 2, -1, 3, 4, -2]
    for (const offset of offsets) {
      if (pending.size >= 3) break
      const index = target + offset * direction
      if (index < 0 || index >= count || images.has(index) || pending.has(index) || missing.has(index)) continue
      pending.add(index)
      const img = new Image()
      img.onload = () => {
        if (!alive) return
        pending.delete(index)
        images.set(index, img)
        paint()
        if (images.size > 14) {
          const farthest = [...images.keys()].sort((a, b) => Math.abs(b - target) - Math.abs(a - target))[0]
          images.delete(farthest)
        }
        fill()
      }
      img.onerror = () => {
        if (!alive) return
        pending.delete(index)
        missing.add(index)
        fill()
        if (!pending.size && shown < 0) onError()
      }
      img.src = '/house/scrub/' + family + '/' + index + '.webp'
    }
  }

  return {
    seek(progress) {
      const next = Math.round(progress * (count - 1))
      if (next !== target) direction = Math.sign(next - target)
      target = next
      paint()
      fill()
    },
    dispose() {
      alive = false
      images.clear()
    },
  }
}
