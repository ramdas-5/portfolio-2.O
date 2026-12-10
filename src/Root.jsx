import { useEffect } from 'react'
import App from './App.jsx'
import BlogListPage from './pages/BlogListPage.jsx'
import BlogPostPage from './pages/BlogPostPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import { useInternalLinks, usePathname } from './lib/router.js'

/**
 * Path switch for the extra pages. Everything else falls through to the
 * portfolio (which keeps its #anchor navigation).
 */
export default function Root() {
  useInternalLinks()
  const pathname = usePathname()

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
