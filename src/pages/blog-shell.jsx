import { useEffect, useState } from 'react'
import KineticGrid from '../components/bg.tsx'
import GooeyNav from '../components/GooeyNav.tsx'
import HalftoneWordmarkFooter from '../components/hatftone-wordmark-footer.tsx'
import TargetCursor from '../components/targetcursor.tsx'
import { usePathname } from '../lib/router.js'

// Same items and settings the portfolio header uses, so the blog nav reads as
// the same control rather than a separate, plainer bar.
const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'Admin', href: '/admin' },
]

// Blog-sized version of the portfolio footer columns.
const FOOTER_COLUMNS = [
  {
    title: 'Blog',
    links: [
      { label: 'All posts', href: '/blog' },
      { label: 'Admin', href: '/admin' },
    ],
  },
  {
    title: 'Portfolio',
    links: [
      { label: 'Home', href: '/' },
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
export function BlogShell({ children, title }) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const activeIndex = pathname.startsWith('/admin') ? 2 : pathname.startsWith('/blog') ? 1 : 0

  useEffect(() => {
    document.title = title ? `${title} — Ramdas Hembram` : 'Blog — Ramdas Hembram'
  }, [title])

  // Same behaviour as the portfolio header: transparent at the top, then a
  // blurred dark bar with a soft shadow once the page scrolls.
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen text-[#f1efea]">
      <header
        className={`sticky top-0 z-30 border-b transition-colors duration-300 ease-in-out ${
          scrolled
            ? 'border-white/[0.08] bg-[#111110]/80 shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 w-full max-w-5xl items-center justify-between gap-4 px-6">
          <a
            href="/"
            className="text-[15px] font-semibold tracking-[-0.01em] text-[#f1efea] transition-opacity hover:opacity-80"
          >
            Ramdas Hembram
            <span className="ml-1.5 hidden font-normal text-white/35 sm:inline">
              / blog
            </span>
          </a>

          {/* Same gooey pill nav as the main page. Below sm the framed pill
              would crowd the brand, so phones get plain links instead. */}
          <div className="hidden sm:block">
            <GooeyNav
              items={NAV_ITEMS}
              activeIndex={activeIndex}
              theme="dark"
              size="sm"
              frame
              particleCount={15}
              spread={56}
              animationTime={600}
              timeVariance={300}
              gooeyness={0.5}
              wobble={0.5}
              hoverEffect
            />
          </div>
          <nav className="flex items-center gap-4 text-sm sm:hidden">
            {NAV_ITEMS.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className={
                  index === activeIndex
                    ? 'text-white'
                    : 'text-white/55 transition-colors hover:text-white'
                }
              >
                {item.label}
              </a>
            ))}
          </nav>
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
          <main className="mx-auto min-h-screen w-full max-w-5xl flex-1 px-6 py-14">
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
