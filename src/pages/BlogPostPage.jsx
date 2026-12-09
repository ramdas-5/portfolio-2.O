import { useEffect, useState } from 'react'
import { BlogShell, formatDate } from './blog-shell.jsx'

export default function BlogPostPage({ slug }) {
  const [state, setState] = useState({ loading: true, post: null, error: '' })

  useEffect(() => {
    let alive = true
    setState({ loading: true, post: null, error: '' })
    fetch(`/api/posts/${encodeURIComponent(slug)}`)
      .then(async (response) => {
        const data = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error(data.error || 'Post not found')
        return data
      })
      .then((data) => {
        if (alive) setState({ loading: false, post: data.post, error: '' })
      })
      .catch((error) => {
        if (alive) setState({ loading: false, post: null, error: error.message })
      })
    return () => {
      alive = false
    }
  }, [slug])

  return (
    <BlogShell title={state.post?.title || 'Post'}>
      <a
        href="/blog"
        className="mb-8 inline-block text-sm text-white/45 transition-colors hover:text-white"
      >
        ← All posts
      </a>

      {state.loading ? (
        <div className="space-y-4">
          <div className="h-10 w-2/3 animate-pulse rounded bg-white/5" />
          <div className="h-4 w-32 animate-pulse rounded bg-white/5" />
          <div className="mt-8 aspect-[16/9] animate-pulse rounded-2xl bg-white/5" />
        </div>
      ) : state.error ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
          <p className="text-2xl font-semibold text-white">Post not found</p>
          <p className="mt-2 text-sm text-white/40">
            It may have been removed, or the link is wrong.
          </p>
        </div>
      ) : state.post ? (
        <article className="mx-auto max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/35">
            {formatDate(state.post.created_at)}
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">
            {state.post.title}
          </h1>
          {state.post.excerpt ? (
            <p className="mt-4 text-lg leading-relaxed text-white/55">
              {state.post.excerpt}
            </p>
          ) : null}

          {state.post.cover_image ? (
            <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
              <img
                src={state.post.cover_image}
                alt={state.post.title}
                className="w-full object-cover"
              />
            </div>
          ) : null}

          <div className="mt-10 whitespace-pre-wrap text-[16.5px] leading-[1.85] text-white/75">
            {state.post.content}
          </div>

          {Array.isArray(state.post.images) && state.post.images.length > 0 ? (
            <div className="mt-12 space-y-6">
              {state.post.images.map((src) => (
                <div key={src} className="overflow-hidden rounded-2xl border border-white/10">
                  <img src={src} alt="" loading="lazy" className="w-full object-cover" />
                </div>
              ))}
            </div>
          ) : null}
        </article>
      ) : null}
    </BlogShell>
  )
}
