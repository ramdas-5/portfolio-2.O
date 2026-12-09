import { useEffect, useState } from 'react'
import { BlogShell, formatDate } from './blog-shell.jsx'

export default function BlogListPage() {
  const [state, setState] = useState({ loading: true, posts: [], error: '' })

  useEffect(() => {
    let alive = true
    fetch('/api/posts')
      .then(async (response) => {
        const data = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error(data.error || 'Could not load posts')
        return data
      })
      .then((data) => {
        if (alive) setState({ loading: false, posts: data.posts || [], error: '' })
      })
      .catch((error) => {
        if (alive) setState({ loading: false, posts: [], error: error.message })
      })
    return () => {
      alive = false
    }
  }, [])

  return (
    <BlogShell title="Blog">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-white/40">
            Notes &amp; writing
          </p>
          <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Blog
          </h1>
        </div>
        <a
          href="/admin"
          className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/60 transition-colors hover:border-white/30 hover:text-white"
        >
          Admin
        </a>
      </div>

      {state.loading ? (
        <div className="grid gap-6 sm:grid-cols-2">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-72 animate-pulse rounded-2xl border border-white/5 bg-white/[0.03]"
            />
          ))}
        </div>
      ) : state.error ? (
        <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-6 text-sm text-red-200/80">
          {state.error}
        </div>
      ) : state.posts.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
          <p className="text-lg font-medium text-white/80">No posts yet</p>
          <p className="mt-2 text-sm text-white/40">
            Check back soon — new writing is on the way.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {state.posts.map((post) => (
            <a
              key={post.id}
              href={`/blog/${encodeURIComponent(post.slug)}`}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors hover:border-white/25 hover:bg-white/[0.04]"
            >
              <div className="aspect-[16/9] overflow-hidden bg-gradient-to-br from-white/10 to-white/[0.02]">
                {post.cover_image ? (
                  <img
                    src={post.cover_image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-3xl font-semibold text-white/15">
                    {post.title?.slice(0, 1)?.toUpperCase() || 'B'}
                  </div>
                )}
              </div>
              <div className="p-5">
                <p className="text-[11px] uppercase tracking-[0.16em] text-white/35">
                  {formatDate(post.created_at)}
                </p>
                <h2 className="mt-2 text-xl font-semibold leading-snug tracking-[-0.01em] text-white">
                  {post.title}
                </h2>
                {post.excerpt ? (
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/50">
                    {post.excerpt}
                  </p>
                ) : null}
                <span className="mt-4 inline-block text-sm text-white/60 transition-colors group-hover:text-white">
                  Read post →
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </BlogShell>
  )
}
