import ContactWithGlobe from '../components/contact-with-globe.tsx'
import { BlogShell } from './blog-shell.jsx'

/**
 * Standalone contact page, sharing the same chrome as the blog so the site
 * keeps one header/footer instead of two different ones. The section supplies
 * its own padding, so the shell renders `flush` (no extra gutters).
 */
export default function ContactPage() {
  return (
    <BlogShell title="Contact" flush>
      <ContactWithGlobe />
    </BlogShell>
  )
}
