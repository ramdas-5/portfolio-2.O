import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import login from './api/auth/login.js'
import logout from './api/auth/logout.js'
import me from './api/auth/me.js'
import posts from './api/posts.js'
import postById from './api/posts/[id].js'
import imageById from './api/images/[id].js'
import upload from './api/upload.js'
import visit from './api/visit.js'
import visits from './api/visits.js'
import sitemap from './api/sitemap.js'
import robots from './api/robots.js'

// The same handlers Vercel deploys under /api run inside the Vite dev server,
// so `npm run dev` needs no second process. Production uses the /api folder.
function blogApi() {
  return {
    name: 'blog-api-dev',
    configureServer(server) {
      // Make server-side .env values visible to the handlers in development.
      const env = loadEnv(server.config.mode, process.cwd(), '')
      for (const [key, value] of Object.entries(env)) {
        if (process.env[key] === undefined) process.env[key] = value
      }

      server.middlewares.use(async (req, res, next) => {
        let url
        try {
          url = new URL(req.url || '/', 'http://localhost')
        } catch {
          return next()
        }
        if (
          !url.pathname.startsWith('/api/') &&
          url.pathname !== '/sitemap.xml' &&
          url.pathname !== '/robots.txt'
        )
          return next()

        const route = matchApiRoute(url.pathname)
        if (!route) {
          res.statusCode = 404
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          return res.end(JSON.stringify({ error: 'Not found' }))
        }

        req.query = {
          ...Object.fromEntries(url.searchParams.entries()),
          ...route.params,
        }
        try {
          await route.handler(req, res)
        } catch (error) {
          if (!res.headersSent) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ error: error?.message || 'Server error' }))
          }
        }
      })
    },
  }
}

function matchApiRoute(pathname) {
  const exact = {
    '/api/auth/login': login,
    '/api/auth/logout': logout,
    '/api/auth/me': me,
    '/api/posts': posts,
    '/api/posts/': posts,
    '/api/upload': upload,
    '/api/visit': visit,
    '/api/visits': visits,
    '/sitemap.xml': sitemap,
    '/robots.txt': robots,
  }
  if (exact[pathname]) return { handler: exact[pathname], params: {} }

  const post = pathname.match(/^\/api\/posts\/([^/]+)\/?$/)
  if (post) {
    return { handler: postById, params: { id: decodeURIComponent(post[1]) } }
  }

  const image = pathname.match(/^\/api\/images\/([^/]+)\/?$/)
  if (image) {
    return { handler: imageById, params: { id: decodeURIComponent(image[1]) } }
  }
  return null
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), blogApi()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    watch: {
      // Windows locks (e.g. images open in a viewer) crash Vite's watcher with
      // EBUSY. These assets still import/serve normally — we just don't watch
      // them for hot reload.
      ignored: ['**/src/components/assest/**'],
    },
  },
})
