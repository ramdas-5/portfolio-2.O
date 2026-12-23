import { useEffect } from 'react'
import KineticGrid from '../components/bg.tsx'
import { LiquidGlassNavbar } from '../components/LiquidGlassNavbar.tsx'
import HalftoneWordmarkFooter from '../components/hatftone-wordmark-footer.tsx'
import TargetCursor from '../components/targetcursor.tsx'
import { usePathname } from '../lib/router.js'

// Same items and settings the portfolio header uses, so the blog nav reads as
// the same control rather than a separate, plainer bar.
const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Brain Spill', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

// Blog-sized version of the portfolio footer columns.
const FOOTER_COLUMNS = [
  {
    title: 'Brain Spill',
    links: [
      { label: 'All posts', href: '/blog' },
    ],
  },
  {
    title: 'Portfolio',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Contact', href: '/contact' },
      { label: 'GitHub', href: 'https://github.com/ramdas-5' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'LinkedIn', href: '//linkedin.com/in/dev-ramdas-' },
      { label: 'Email', href: 'mailto:ramdashembram05@gmail.com' },
    ],
  },
]

/**
 * Shared chrome for the public blog, a single post, and the admin area.
 * The animated kinetic grid is the same background the portfolio uses, so the
 * blog reads as part of the same site. The header stays outside it: the grid
 * wrapper clips overflow, which would stop a sticky header from sticking.
 */
export function BlogShell({ children, title, flush = false }) {
  const pathname = usePathname()
  const activeHref = pathname.startsWith('/blog')
    ? '/blog'
    : pathname.startsWith('/contact')
      ? '/contact'
      : '/'
  const sectionSuffix = pathname.startsWith('/contact')
    ? '/ contact'
    : pathname.startsWith('/admin')
      ? '/ admin'
      : '/ brain spill'

  useEffect(() => {
    document.title = title ? `${title} — Ramdas Hembram` : 'Brain Spill — Ramdas Hembram'
  }, [title])

  return (
    <div className="min-h-screen text-[#f1efea]">
      <header className="sticky top-0 z-30">
        <div className="mx-auto flex h-20 w-full max-w-5xl items-center px-6">
          <LiquidGlassNavbar
            embedded
            theme="dark"
            logoHref="/"
            activeHref={activeHref}
            logo={
              <span className="text-[15px] font-semibold tracking-[-0.01em]">
                Ramdas Hembram
                <span className="ml-1.5 hidden font-normal text-white/35 sm:inline">
                  {sectionSuffix}
                </span>
              </span>
            }
            items={NAV_ITEMS}
          />
        </div>
      </header>

      <KineticGrid>
        {/* Flex column at full viewport height: short pages (an empty or small
            blog list) keep the footer at the bottom instead of letting it ride
            up into the middle of the content. */}
        <div className="flex min-h-screen flex-col">
          {/* The content area always fills at least the viewport height, so the
              footer starts below the fold: nothing of it is visible until you
              scroll down. */}
          <main
            className={
              flush
                ? 'mx-auto min-h-screen w-full max-w-5xl flex-1'
                : 'mx-auto min-h-screen w-full max-w-5xl flex-1 px-6 py-14'
            }
          >
            {children}
          </main>

          {/* Same halftone wordmark footer as the portfolio home page. */}
          <div>
            <HalftoneWordmarkFooter
              className="relative z-10"
              wordmark="ramdas"
              label="Ramdas Hembram"
              meta="©2026 · Kolkata, India"
              columns={FOOTER_COLUMNS}
              preset="night"
              palette={{ background: 'transparent', ink: '#f1efea', warm: '#e9762b' }}
              fontFamily="'Geist', 'Helvetica Neue', Arial, sans-serif"
              fontWeight={800}
              height="clamp(440px, 62vh, 640px)"
              dotGap={6}
              radius={90}
              crop={0.22}
              grain={0.5}
              backToTop
              interactive
            />
          </div>
        </div>
      </KineticGrid>

      {/* Same reticle cursor as the portfolio, so the blog feels like the same
          site. Rendered at root level (it portals to <body>) and above the grid. */}
      <TargetCursor
        targetSelector="a, button, label, [role='button'], .cursor-target"
        spinDuration={2}
        hoverDuration={0.2}
        size={36}
        cornerSize={12}
        thickness={3}
        padding={6}
        dotSize={4}
        cursorColor="#ffffff"
        cursorColorOnTarget="#ffffff"
        blendMode="normal"
        parallaxOn
        matchRadius
        showLabel
        clickEffect
        hideDefaultCursor
      />
    </div>
  )
}

export function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
