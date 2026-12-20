import { useEffect } from 'react'
import App from './App.jsx'
import BlogListPage from './pages/BlogListPage.jsx'
import BlogPostPage from './pages/BlogPostPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import { useInternalLinks, usePathname } from './lib/router.js'

function getVisitorId() {
  try {
    const key = 'portfolio_visitor_id'
    let id = window.localStorage.getItem(key)
    if (!id) {
      id =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `v-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
      window.localStorage.setItem(key, id)
    }
    return id
  } catch {
    return ''
  }
}

// Fire-and-forget page-view ping for the admin visitor panel. Device/IP/geo
// details are resolved server-side in /api/visit.
function trackVisit() {
  const body = JSON.stringify({
    visitorId: getVisitorId(),
    path: window.location.pathname + window.location.search,
    referrer: document.referrer || '',
    language: navigator.language || '',
    timezone: (() => {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone || ''
      } catch {
        return ''
      }
    })(),
    screen: `${window.screen?.width || 0}x${window.screen?.height || 0}`,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
  })
  fetch('/api/visit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: true,
  }).catch(() => {})
}

/**
 * Path switch for the extra pages. Everything else falls through to the
 * portfolio (which keeps its #anchor navigation).
 */
export default function Root() {
  useInternalLinks()
  const pathname = usePathname()

  useEffect(() => {
    const timer = window.setTimeout(trackVisit, 500)
    return () => window.clearTimeout(timer)
  }, [pathname])

  useEffect(() => {
    if (
      !pathname.startsWith('/blog') &&
      !pathname.startsWith('/admin') &&
      !pathname.startsWith('/contact')
    ) {
      document.title = 'Ramdas Hembram — Portfolio'
    }
  }, [pathname])

  if (pathname === '/blog' || pathname === '/blog/') {
    return <BlogListPage />
  }

  const post = pathname.match(/^\/blog\/([^/]+)\/?$/)
  if (post) {
    return <BlogPostPage slug={decodeURIComponent(post[1])} />
  }

  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return <AdminPage />
  }

  if (pathname === '/contact' || pathname === '/contact/') {
    return <ContactPage />
  }

  return <App />
}
