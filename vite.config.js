import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import deployment from './vercel.json'

// Exercise the deployment routes and headers when serving the production build locally.
function previewRoutes() {
  return {
    name: 'static-page-preview',
    configurePreviewServer(server) {
      const dist = resolve(server.config.root, server.config.build.outDir)
      const rules = deployment.routes.slice(0, deployment.routes.findIndex(route => route.handle === 'filesystem'))
        .map(rule => ({ ...rule, pattern: new RegExp('^' + rule.src + '$') }))
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url, 'http://localhost')
        for (const rule of rules) {
          if (!rule.pattern.test(url.pathname)) continue
          for (const [name, value] of Object.entries(rule.headers || {})) {
            res.setHeader(name, name === 'Location' ? url.pathname.replace(rule.pattern, value) + url.search : value)
          }
          if (rule.status) { res.statusCode = rule.status; res.end(); return }
          if (rule.dest) { req.url = rule.dest + url.search; break }
        }
        next()
      })
      return () => server.middlewares.use((_req, res) => {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(readFileSync(resolve(dist, '404.html')))
      })
    },
  }
}

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? 'custom' : 'spa',
  plugins: [react(), tailwindcss(), previewRoutes()],
}))
