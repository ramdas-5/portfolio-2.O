import { useEffect, useState } from 'react'
import { ArticleCard } from '../components/card-8.tsx'
import ApertureCarousel from '../components/aperture-carousel.tsx'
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
        <article className="mx-auto w-full max-w-5xl">
          {(() => {
            const gallery = [state.post.cover_image, ...(state.post.images || [])].filter(Boolean)
            return gallery.length > 0 ? (
              <div className="mb-8 overflow-hidden rounded-2xl border border-white/10">
                <ApertureCarousel
                  slides={gallery.map((image) => ({ image, alt: state.post.title }))}
                  height="clamp(240px, 56vw, 520px)"
                  autoplay={gallery.length > 1 ? 6000 : 0}
                  fit="contain"
                  ink="#f1efea"
                  ariaLabel={`${state.post.title} images`}
                />
              </div>
            ) : null
          })()}

          {/* Featured card: post details and body */}
          <ArticleCard
            featured
            showMedia={false}
            imageAlt={state.post.title}
            title={state.post.title}
            headingLevel={1}
            description={state.post.excerpt}
            authorName="Ramdas Hembram"
            date={formatDate(state.post.created_at)}
            readTime={`${Math.max(
              1,
              Math.ceil((state.post.content || '').length / 1000)
            )} min read`}
          >
            {state.post.content}
          </ArticleCard>
        </article>
      ) : null}
    </BlogShell>
  )
}
