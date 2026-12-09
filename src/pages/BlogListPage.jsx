import { useEffect, useState } from 'react'
import { GlassBlogCard } from '../components/blog-card.tsx'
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
          {state.posts.map((post, index) => (
            <GlassBlogCard
              key={post.id}
              index={index}
              href={`/blog/${encodeURIComponent(post.slug)}`}
              title={post.title}
              excerpt={post.excerpt}
              image={post.cover_image || undefined}
              date={formatDate(post.created_at)}
              readTime={
                post.read_minutes ? `${post.read_minutes} min read` : undefined
              }
              author={{ name: 'Ramdas Hembram' }}
            />
          ))}
        </div>
      )}
    </BlogShell>
  )
}
