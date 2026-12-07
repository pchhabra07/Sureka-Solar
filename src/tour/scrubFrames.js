// Each sheet contains nonconsecutive film frames. The small overview covers
// the whole shot first; subsequent sheets fill the gaps, including in reverse.
export function createScrubFrames(canvas, portrait, onReady, onError) {
  const base = '/house/scrub/' + (portrait ? 'portrait' : 'scroll') + '/'
  const count = portrait ? 96 : 64
  const tiles = Array(count).fill(null)
  const context = canvas.getContext('2d', { alpha: false })
  const pending = new Set()
  let alive = true
  let target = 0
  let painted = null
  let sharp = null
  let loadingSharp = false
  let settled = false
  let nextSheet = 0
  let inFlight = false
  let moved = false
  let ready = false
  let repaint = 0
  let timer = 0

  async function load(file) {
    const image = new Image()
    image.decoding = 'async'
    pending.add(image)
    image.src = base + file
    try {
      await image.decode()
      return alive ? image : null
    } catch {
      return null
    } finally {
      pending.delete(image)
    }
  }

  function paint() {
    repaint = 0
    let best = sharp
    for (const tile of tiles) {
      if (tile && (!best || Math.abs(tile.index - target) < Math.abs(best.index - target))) best = tile
    }
    if (!best || painted === best) return
    const { image, x, y, width, height } = best
    if (width !== canvas.width || height !== canvas.height) {
      canvas.width = width
      canvas.height = height
    }
    context.drawImage(image, x, y, width, height, 0, 0, width, height)
    painted = best
    if (!ready) { ready = true; onReady() }
  }

  function schedulePaint() {
    if (alive && !repaint) repaint = requestAnimationFrame(paint)
  }

  async function sharpen() {
    if (!alive || loadingSharp || sharp?.index === target) return
    loadingSharp = true
    const index = target
    const image = await load(index + '.webp')
    loadingSharp = false
    if (!alive) return
    if (image && index === target) {
      sharp = { index, image, x: 0, y: 0, width: image.width, height: image.height }
      schedulePaint()
    } else if (index !== target && settled) {
      sharpen()
    } else if (!image && !ready && !inFlight && nextSheet === order.length) {
      onError()
    }
  }

  const order = ['overview', 0, 2, 1, 3]
  async function loadNextSheet() {
    if (!alive || inFlight || nextSheet >= order.length) return
    const layer = order[nextSheet++]
    inFlight = true
    const overview = layer === 'overview'
    const image = await load(overview ? 'overview.webp' : 'strip-' + layer + '.webp')
    inFlight = false
    if (!alive) return
    if (image) {
      const stride = overview ? 8 : 4
      const indices = []
      for (let i = overview ? 0 : layer; i < count; i += stride) indices.push(i)
      if (overview) indices.push(count - 1)
      const width = image.width / 4
      const height = image.height / Math.ceil(indices.length / 4)
      indices.forEach((index, slot) => {
        tiles[index] = { index, image, width, height, x: (slot % 4) * width, y: Math.floor(slot / 4) * height }
      })
      schedulePaint()
    }
    // Warm the even frames first. Fetch the remaining detail once the visitor scrolls.
    if (moved || nextSheet === 1 || !image) loadNextSheet()
    if (!image && nextSheet === order.length && !inFlight && !ready) sharpen()
  }

  loadNextSheet()
  return {
    seek(progress) {
      const next = Math.round(progress * (count - 1))
      if (next === target && (timer || settled)) return
      moved ||= next !== target
      target = next
      settled = false
      schedulePaint()
      if (moved) loadNextSheet()
      clearTimeout(timer)
      timer = setTimeout(() => {
        settled = true
        sharpen()
      }, 150)
    },
    dispose() {
      alive = false
      cancelAnimationFrame(repaint)
      clearTimeout(timer)
      for (const image of pending) image.removeAttribute('src')
      tiles.fill(null)
      painted = sharp = null
    },
  }
}
