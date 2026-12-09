import assert from 'node:assert/strict'
import { readFile, stat } from 'node:fs/promises'
import test from 'node:test'
import { createScrubFrames } from '../src/tour/scrubFrames.js'
import { pages, siteOrigin } from '../src/routeMeta.js'

test('a missing 2D context selects the still before requesting any frames', () => {
  let failures = 0
  const canvas = { getContext: () => null }
  const frames = createScrubFrames(canvas, true, () => assert.fail('unexpected frame'), () => failures++)
  assert.equal(frames, null)
  assert.equal(failures, 1)
})

test('each public route has content, contact details and share metadata in the build', async () => {
  for (const [route, page] of Object.entries(pages)) {
    const html = await readFile('dist/' + (route.slice(1) || 'index') + '.html', 'utf8')
    assert.ok(html.includes('<title>' + page.title + '</title>'))
    assert.ok(html.includes('rel="canonical" href="' + siteOrigin + route + '"'))
    assert.ok(html.includes('property="og:description" content="' + page.description + '"'))
    assert.match(html, /<h1\b/)
    assert.match(html, /href="tel:\+919220901593"/)
  }
})

test('the initial hero media fits the 85 KiB compact and 150 KiB large budgets', async () => {
  for (const shape of ['portrait', 'scroll']) {
    for (const [variant, budget] of [[720, 85], [1080, 150]]) {
      const poster = await stat('dist/house/rooftop-' + shape + '-' + variant + '.webp')
      assert.ok(poster.size <= budget * 1024, shape + ' ' + variant + ' is over budget')
    }
  }
})

test('every group of eight touch frames fits in one small download', async () => {
  for (const [orientation, groups] of [['portrait', 12], ['scroll', 8]]) {
    for (let group = 0; group < groups; group++) {
      const file = 'dist/house/scrub/' + orientation + '/sequence-' + group + '.webp'
      const sheet = await stat(file)
      assert.ok(sheet.size > 0 && sheet.size <= 56 * 1024, file)
    }
  }
})
