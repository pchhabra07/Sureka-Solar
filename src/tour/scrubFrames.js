const framesPerSheet = 8
const columns = 4

// Keep the frames around the playhead decoded. Adjacent frames share a small
// sheet so the next scroll position usually needs only a canvas draw.
export function createScrubFrames(canvas, portrait, setVisible, onError) {
  const context = canvas?.getContext('2d', { alpha: false })
  if (!context) {
    onError()
    return null
  }
  const base = '/house/scrub/' + (portrait ? 'portrait' : 'scroll') + '/'
  const count = portrait ? 96 : 64
  const sheets = new Map()
  let target = -1
  let direction = 1
  let drawnImage = null
  let drawnIndex = -1
  let exact = null
  let sharpTimer = 0
  let exactFailed = false
  let alive = true

  function load(file, priority = 'auto') {
    const image = new Image()
    image.decoding = 'async'
    image.fetchPriority = priority
    image.src = base + file + '.webp'
    return image
  }

  function draw(image, index, slot, width, height) {
    if (image === drawnImage && index === drawnIndex) return
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width
      canvas.height = height
    }
    context.drawImage(image, (slot % columns) * width, Math.floor(slot / columns) * height,
      width, height, 0, 0, width, height)
    if (!drawnImage) setVisible(true)
    drawnIndex = index
    drawnImage = image
  }

  function paintNearest() {
    if (target === 0) return
    let nearest
    let distance = Infinity
    for (const [group, sheet] of sheets) {
      if (!sheet.ready) continue
      const first = group * framesPerSheet
      const index = Math.min(first + framesPerSheet - 1, Math.max(first, target))
      if (Math.abs(index - target) < distance) {
        nearest = { image: sheet.image, index, slot: index - first }
        distance = Math.abs(index - target)
      }
    }
    // Keep the full-size still when a prefetched sheet finishes after settling.
    if (nearest && !(drawnIndex === target && drawnImage === exact)) {
      const { image, index, slot } = nearest
      draw(image, index, slot, image.naturalWidth / columns, image.naturalHeight / 2)
    }
  }

  function checkFailure() {
    if (!drawnImage && exactFailed && sheets.get(Math.floor(target / framesPerSheet))?.failed) onError()
  }

  function requestSheet(group, priority) {
    if (group < 0 || group >= count / framesPerSheet) return
    const existing = sheets.get(group)
    if (existing) {
      if (!existing.ready && priority === 'high') existing.image.fetchPriority = priority
      return
    }
    const image = load('sequence-' + group, priority)
    const sheet = { image, ready: false, failed: false }
    sheets.set(group, sheet)
    image.decode().then(() => {
      if (sheets.get(group) !== sheet) return
      sheet.ready = true
      paintNearest()
      if (group === Math.floor(target / framesPerSheet)) requestSheet(group + direction, 'low')
    }, () => {
      if (sheets.get(group) !== sheet) return
      sheet.failed = true
      checkFailure()
    })
  }

  function sharpen() {
    const index = target
    const image = load(index)
    exact = image
    image.decode().then(() => {
      if (alive && exact === image) draw(image, index, 0, image.naturalWidth, image.naturalHeight)
    }, () => {
      if (!alive || exact !== image) return
      exactFailed = true
      checkFailure()
    })
  }

  return {
    seek(progress) {
      const next = Math.round(progress * (count - 1))
      if (next === target) return
      direction = next > target ? 1 : -1
      target = next
      const group = Math.floor(target / framesPerSheet)
      for (const [key, sheet] of sheets) {
        if (Math.abs(key - group) <= 1) continue
        sheets.delete(key)
        if (!sheet.ready) sheet.image.removeAttribute('src')
      }
      clearTimeout(sharpTimer)
      exact?.removeAttribute('src')
      exact = null
      exactFailed = false
      if (target === 0 && drawnImage) {
        setVisible(false)
        drawnImage = null
        drawnIndex = -1
      }
      requestSheet(group, 'high')
      if (drawnImage || sheets.get(group).ready) requestSheet(group + direction, 'low')
      paintNearest()
      if (next !== 0) sharpTimer = setTimeout(sharpen, 220)
    },
    dispose() {
      alive = false
      clearTimeout(sharpTimer)
      exact?.removeAttribute('src')
      for (const { image } of sheets.values()) image.removeAttribute('src')
      sheets.clear()
      drawnImage = exact = null
    },
  }
}
