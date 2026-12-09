import { readFile, writeFile } from 'node:fs/promises'
import { build } from 'vite'
import { missingPage, pages, siteOrigin } from '../src/routeMeta.js'

// Keep the server renderer out of the publish directory.
const serverDir = 'node_modules/.vite/sureka-prerender'
await build({ build: { ssr: 'src/entry-server.jsx', outDir: serverDir, copyPublicDir: false,
  rolldownOptions: { output: { entryFileNames: 'render.mjs' } } } })
const { render } = await import('../' + serverDir + '/render.mjs')
const template = await readFile('dist/index.html', 'utf8')
for (const [path, meta] of Object.entries({ ...pages, '/404': missingPage })) {
  const url = siteOrigin + path
  const head = [
    '<title>' + meta.title + '</title>',
    '<meta name="description" content="' + meta.description + '">',
    '<meta property="og:title" content="' + meta.title + '">',
    '<meta property="og:description" content="' + meta.description + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Sureka Energies">',
    '<meta property="og:image" content="' + siteOrigin + '/solar-preview.jpg">',
    '<meta name="twitter:card" content="summary_large_image">',
    ...(path === '/404' ? ['<meta name="robots" content="noindex">'] : [
      '<link rel="canonical" href="' + url + '">',
      '<meta property="og:url" content="' + url + '">',
    ]),
  ].join('\n  ')
  const html = template.replace(/<title>.*?<\/title>/, () => head)
    .replace('<div id="root"></div>', () => '<div id="root">' + render(path) + '</div>')
  await writeFile('dist/' + (path.slice(1) || 'index') + '.html', html)
}
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + siteOrigin + '/sitemap.xml\n')
await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  Object.keys(pages).map(path => '  <url><loc>' + siteOrigin + path + '</loc></url>').join('\n') + '\n</urlset>\n')
