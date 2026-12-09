import { useEffect } from 'react'

/** Shared chrome for the public blog, a single post, and the admin area. */
export function BlogShell({ children, title }) {
  useEffect(() => {
    document.title = title ? `${title} — Ramdas Hembram` : 'Blog — Ramdas Hembram'
  }, [title])

  return (
    <div className="min-h-screen bg-[#111110] text-[#f1efea]">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#111110]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-6">
          <a
            href="/"
            className="text-[15px] font-semibold tracking-[-0.01em] text-[#f1efea] transition-opacity hover:opacity-80"
          >
            Ramdas Hembram
            <span className="ml-1.5 font-normal text-white/35">/ blog</span>
          </a>
          <nav className="flex items-center gap-5 text-sm text-white/55">
            <a href="/" className="transition-colors hover:text-white">
              Home
            </a>
            <a href="/blog" className="transition-colors hover:text-white">
              Blog
            </a>
            <a href="/admin" className="transition-colors hover:text-white">
              Admin
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-6 py-14">{children}</main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-8 text-[11px] uppercase tracking-[0.16em] text-white/35">
          <span>©2026 · Kolkata, India</span>
          <a href="/" className="transition-colors hover:text-white/70">
            Back to portfolio
          </a>
        </div>
      </footer>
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
