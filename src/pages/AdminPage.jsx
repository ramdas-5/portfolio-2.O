import { useCallback, useEffect, useState } from 'react'
import { BlogShell, formatDate } from './blog-shell.jsx'
import { slugify, uploadImage } from './image-utils.js'

const EMPTY = {
  id: null,
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  cover_image: '',
  images: [],
  published: false,
}

const inputClass =
  'w-full rounded-lg border border-white/10 bg-black/25 px-3 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-white/30'

function formatDateTime(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

function formatLocation(visit) {
  const parts = [visit.city, visit.region, visit.country].filter(Boolean)
  return parts.length ? parts.join(', ') : '—'
}

function VisitorsPanel({ visits, stats, devices, pages, loading, error }) {
  const cards = [
    { label: 'Total visits', value: stats?.total ?? 0 },
    { label: 'Unique visitors', value: stats?.unique_visitors ?? 0 },
    { label: 'Last 24 hours', value: stats?.last_24h ?? 0 },
    { label: 'Unique (24h)', value: stats?.unique_24h ?? 0 },
  ]
  const maxDeviceCount = Math.max(1, ...devices.map((item) => Number(item.count) || 0))

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
          >
            <p className="text-[10px] uppercase tracking-[0.16em] text-white/35">
              {card.label}
            </p>
            <p className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-white">
              {Number(card.value || 0).toLocaleString('en-IN')}
            </p>
          </div>
        ))}
      </div>

      {(devices.length > 0 || pages.length > 0) && (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <p className="text-[10px] uppercase tracking-[0.16em] text-white/35">
              Devices
            </p>
            <div className="mt-3 space-y-2.5">
              {devices.length === 0 ? (
                <p className="text-xs text-white/35">No data yet.</p>
              ) : (
                devices.map((item) => (
                  <div key={item.device_type} className="flex items-center gap-3">
                    <span className="w-16 shrink-0 text-xs text-white/65">
                      {item.device_type}
                    </span>
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/5">
                      <span
                        className="block h-full rounded-full bg-[#f1efea]/70"
                        style={{
                          width: `${Math.max(6, Math.round((Number(item.count) / maxDeviceCount) * 100))}%`,
                        }}
                      />
                    </span>
                    <span className="w-8 text-right text-xs tabular-nums text-white/45">
                      {item.count}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            <p className="text-[10px] uppercase tracking-[0.16em] text-white/35">
              Top pages
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {pages.length === 0 ? (
                <p className="text-xs text-white/35">No data yet.</p>
              ) : (
                pages.map((item) => (
                  <span
                    key={item.path}
                    className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-white/60"
                  >
                    <span className="font-mono">{item.path}</span>
                    <span className="ml-1.5 text-white/35">×{item.count}</span>
                  </span>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {error ? (
        <p className="rounded-lg border border-red-400/20 bg-red-400/5 px-4 py-2.5 text-sm text-red-200/80">
          {error}
        </p>
      ) : null}

      <div>
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-[10px] uppercase tracking-[0.16em] text-white/35">
            Recent visits {visits.length ? `· ${visits.length}` : ''}
          </p>
          {loading ? <span className="text-xs text-white/30">Loading…</span> : null}
        </div>

        {loading && visits.length === 0 ? (
          <div className="space-y-3">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-16 animate-pulse rounded-xl border border-white/5 bg-white/[0.03]"
              />
            ))}
          </div>
        ) : visits.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
            <p className="text-lg font-medium text-white/80">No visits recorded yet</p>
            <p className="mt-2 text-sm text-white/40">
              Open the site in a browser and this panel will show the device,
              IP address, approximate location and page visited.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02]">
            <table className="w-full min-w-[1020px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[10px] uppercase tracking-[0.14em] text-white/35">
                  <th className="px-4 py-3 font-medium">Time</th>
                  <th className="px-4 py-3 font-medium">IP address</th>
                  <th className="px-4 py-3 font-medium">Device</th>
                  <th className="px-4 py-3 font-medium">Location</th>
                  <th className="px-4 py-3 font-medium">Page</th>
                  <th className="px-4 py-3 font-medium">Referrer</th>
                  <th className="px-4 py-3 font-medium">Browser details</th>
                </tr>
              </thead>
              <tbody>
                {visits.map((visit) => (
                  <tr
                    key={visit.id}
                    className="border-b border-white/5 align-top last:border-0"
                  >
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-white/55">
                      {formatDateTime(visit.created_at)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className="font-mono text-xs text-white/85">
                        {visit.ip || '—'}
                      </span>
                      {visit.is_bot ? (
                        <span className="ml-2 rounded-full bg-amber-400/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] text-amber-300/80">
                          Bot
                        </span>
                      ) : null}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <p className="text-xs text-white/80">{visit.device_type}</p>
                      <p className="mt-0.5 text-xs text-white/40">
                        {visit.browser} · {visit.os}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-xs text-white/65">
                      {formatLocation(visit)}
                      {visit.latitude != null && visit.longitude != null ? (
                        <p className="mt-0.5 font-mono text-[11px] text-white/30">
                          {Number(visit.latitude).toFixed(2)},{' '}
                          {Number(visit.longitude).toFixed(2)}
                        </p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3">
                      <span className="break-all font-mono text-xs text-white/75">
                        {visit.path || '/'}
                      </span>
                    </td>
                    <td className="max-w-[180px] px-4 py-3 text-xs text-white/45">
                      <span className="line-clamp-2 break-all" title={visit.referrer || ''}>
                        {visit.referrer || 'Direct / none'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-white/40">
                      <p>
                        {[visit.language, visit.timezone].filter(Boolean).join(' · ') || '—'}
                      </p>
                      <p className="mt-0.5">
                        {[visit.screen, visit.viewport].filter(Boolean).join(' → ') || '—'}
                      </p>
                      {visit.user_agent ? (
                        <p
                          className="mt-1 line-clamp-2 max-w-[280px] break-all text-[11px] text-white/25"
                          title={visit.user_agent}
                        >
                          {visit.user_agent}
                        </p>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="text-xs leading-relaxed text-white/30">
        Each row is one page view. IP address, user agent and approximate location
        come from request headers (location is filled by Vercel&apos;s edge geo
        headers in production). Device type, browser, OS, language, timezone and
        screen size are derived from the visiting browser. Visitor IDs are
        anonymous random values kept in localStorage.
      </p>
    </div>
  )
}

export default function AdminPage() {
  const [checking, setChecking] = useState(true)
  const [authed, setAuthed] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loggingIn, setLoggingIn] = useState(false)

  const [posts, setPosts] = useState([])
  const [loadingPosts, setLoadingPosts] = useState(false)
  const [listError, setListError] = useState('')
  const [notice, setNotice] = useState('')

  const [editorOpen, setEditorOpen] = useState(false)
  const [draft, setDraft] = useState(EMPTY)
  const [slugTouched, setSlugTouched] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState('')
  const [uploadError, setUploadError] = useState('')

  const [tab, setTab] = useState('posts')
  const [visits, setVisits] = useState([])
  const [visitStats, setVisitStats] = useState(null)
  const [visitDevices, setVisitDevices] = useState([])
  const [visitPages, setVisitPages] = useState([])
  const [loadingVisits, setLoadingVisits] = useState(false)
  const [visitsError, setVisitsError] = useState('')
  const [clearingVisits, setClearingVisits] = useState(false)

  const loadVisits = useCallback(async () => {
    setLoadingVisits(true)
    setVisitsError('')
    try {
      const response = await fetch('/api/visits?limit=200')
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || 'Could not load visits')
      setVisits(data.visits || [])
      setVisitStats(data.stats || null)
      setVisitDevices(data.devices || [])
      setVisitPages(data.pages || [])
    } catch (error) {
      setVisitsError(error.message)
    } finally {
      setLoadingVisits(false)
    }
  }, [])

  const loadPosts = useCallback(async () => {
    setLoadingPosts(true)
    setListError('')
    try {
      const response = await fetch('/api/posts?all=1')
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || 'Could not load posts')
      setPosts(data.posts || [])
    } catch (error) {
      setListError(error.message)
    } finally {
      setLoadingPosts(false)
    }
  }, [])

  useEffect(() => {
    let alive = true
    fetch('/api/auth/me')
      .then((response) => response.json())
      .then((data) => {
        if (!alive) return
        setAuthed(Boolean(data.authenticated))
        setChecking(false)
        if (data.authenticated) loadPosts()
      })
      .catch(() => {
        if (alive) setChecking(false)
      })
    return () => {
      alive = false
    }
  }, [loadPosts])

  useEffect(() => {
    if (!authed || tab !== 'visitors') return undefined
    loadVisits()
    const timer = window.setInterval(loadVisits, 30000)
    return () => window.clearInterval(timer)
  }, [authed, tab, loadVisits])

  async function handleClearVisits() {
    if (!window.confirm('Clear all recorded visits? This cannot be undone.')) return
    setClearingVisits(true)
    setVisitsError('')
    try {
      const response = await fetch('/api/visits', { method: 'DELETE' })
      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data.error || 'Could not clear visits')
      }
      await loadVisits()
    } catch (error) {
      setVisitsError(error.message)
    } finally {
      setClearingVisits(false)
    }
  }

  async function handleLogin(event) {
    event.preventDefault()
    setLoggingIn(true)
    setLoginError('')
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || 'Login failed')
      setAuthed(true)
      setPassword('')
      await loadPosts()
    } catch (error) {
      setLoginError(error.message)
    } finally {
      setLoggingIn(false)
    }
  }

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => {})
    setAuthed(false)
    setPosts([])
    setEditorOpen(false)
    setDraft(EMPTY)
    setVisits([])
    setVisitStats(null)
    setTab('posts')
  }

  function openNew() {
    setDraft({ ...EMPTY })
    setSlugTouched(false)
    setNotice('')
    setUploadError('')
    setEditorOpen(true)
  }

  function openEdit(post) {
    setDraft({
      id: post.id,
      title: post.title || '',
      slug: post.slug || '',
      excerpt: post.excerpt || '',
      content: post.content || '',
      cover_image: post.cover_image || '',
      images: Array.isArray(post.images) ? post.images : [],
      published: Boolean(post.published),
    })
    setSlugTouched(true)
    setNotice('')
    setUploadError('')
    setEditorOpen(true)
  }

  function setField(field, value) {
    setDraft((current) => ({ ...current, [field]: value }))
  }

  function changeTitle(value) {
    setDraft((current) => ({
      ...current,
      title: value,
      slug: slugTouched ? current.slug : slugify(value),
    }))
  }

  async function uploadCover(file) {
    setUploading('cover')
    setNotice('')
    setUploadError('')
    try {
      const data = await uploadImage(file, 'thumbnails')
      setField('cover_image', data.url)
    } catch (error) {
      setUploadError(error.message)
    } finally {
      setUploading('')
    }
  }

  async function uploadGallery(files) {
    setUploading('images')
    setNotice('')
    setUploadError('')
    try {
      const urls = []
      for (const file of files) {
        const data = await uploadImage(file, 'posts')
        urls.push(data.url)
      }
      setDraft((current) => ({ ...current, images: [...current.images, ...urls] }))
    } catch (error) {
      setUploadError(error.message)
    } finally {
      setUploading('')
    }
  }

  async function handleSave(event) {
    event.preventDefault()
    if (!draft.title.trim()) {
      setNotice('A headline is required.')
      return
    }
    setSaving(true)
    setNotice('')
    try {
      const body = {
        title: draft.title,
        slug: draft.slug,
        excerpt: draft.excerpt,
        content: draft.content,
        cover_image: draft.cover_image || null,
        images: draft.images,
        published: draft.published,
      }
      const response = await fetch(draft.id ? `/api/posts/${draft.id}` : '/api/posts', {
        method: draft.id ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || 'Could not save post')
      setNotice(draft.id ? 'Post updated.' : 'Post created.')
      await loadPosts()
      setEditorOpen(false)
      setDraft(EMPTY)
    } catch (error) {
      setNotice(error.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(post) {
    if (!window.confirm(`Delete “${post.title}”? This cannot be undone.`)) return
    try {
      const response = await fetch(`/api/posts/${post.id}`, { method: 'DELETE' })
      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data.error || 'Could not delete post')
      }
      setNotice('Post deleted.')
      await loadPosts()
    } catch (error) {
      setListError(error.message)
    }
  }

  if (checking) {
    return (
      <BlogShell title="Admin">
        <div className="py-24 text-center text-sm text-white/40">Checking session…</div>
      </BlogShell>
    )
  }

  if (!authed) {
    return (
      <BlogShell title="Admin login">
        <div className="mx-auto mt-6 max-w-md rounded-2xl border border-white/10 bg-white/[0.02] p-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/35">Private area</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-white">
            Admin login
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-white/45">
            Only the site owner can sign in. From here you can publish, edit and
            delete blog posts.
          </p>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-white/40">
                Email
              </span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="username"
                required
                className={inputClass}
                placeholder="you@example.com"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-white/40">
                Password
              </span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
                className={inputClass}
                placeholder="••••••••"
              />
            </label>

            {loginError ? (
              <p className="rounded-lg border border-red-400/20 bg-red-400/5 px-3 py-2 text-sm text-red-200/80">
                {loginError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-lg bg-[#f1efea] px-4 py-2.5 text-sm font-semibold text-[#111110] transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {loggingIn ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </BlogShell>
    )
  }

  return (
    <BlogShell title="Admin — blog">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-white/35">Dashboard</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-[-0.03em] text-white">
            {tab === 'visitors' ? 'Website visitors' : 'Your posts'}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/55 transition-colors hover:border-white/30 hover:text-white"
          >
            Sign out
          </button>
          {tab === 'visitors' ? (
            <>
              <button
                type="button"
                onClick={loadVisits}
                disabled={loadingVisits}
                className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition-colors hover:border-white/30 hover:text-white disabled:opacity-50"
              >
                {loadingVisits ? 'Refreshing…' : 'Refresh'}
              </button>
              <button
                type="button"
                onClick={handleClearVisits}
                disabled={clearingVisits || visits.length === 0}
                className="rounded-full border border-red-400/20 px-4 py-2 text-sm text-red-300/70 transition-colors hover:border-red-400/40 hover:text-red-200 disabled:opacity-40"
              >
                {clearingVisits ? 'Clearing…' : 'Clear log'}
              </button>
            </>
          ) : !editorOpen ? (
            <button
              type="button"
              onClick={openNew}
              className="rounded-full bg-[#f1efea] px-4 py-2 text-sm font-semibold text-[#111110] transition-opacity hover:opacity-90"
            >
              + New post
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setEditorOpen(false)
                setNotice('')
              }}
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/55 transition-colors hover:border-white/30 hover:text-white"
            >
              Back to list
            </button>
          )}
        </div>
      </div>

      <div className="mb-8 inline-flex rounded-full border border-white/10 bg-white/[0.02] p-1">
        {[
          { id: 'posts', label: 'Posts' },
          { id: 'visitors', label: 'Visitors' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
              tab === item.id
                ? 'bg-[#f1efea] font-semibold text-[#111110]'
                : 'text-white/50 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {notice ? (
        <p className="mb-6 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white/65">
          {notice}
        </p>
      ) : null}

      {tab === 'visitors' ? (
        <VisitorsPanel
          visits={visits}
          stats={visitStats}
          devices={visitDevices}
          pages={visitPages}
          loading={loadingVisits}
          error={visitsError}
        />
      ) : editorOpen ? (
        <form
          onSubmit={handleSave}
          className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block md:col-span-2">
              <span className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-white/40">
                Headline
              </span>
              <input
                value={draft.title}
                onChange={(event) => changeTitle(event.target.value)}
                className={inputClass}
                placeholder="What is this post about?"
                required
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-white/40">
                URL slug
              </span>
              <input
                value={draft.slug}
                onChange={(event) => {
                  setSlugTouched(true)
                  setField('slug', event.target.value)
                }}
                className={inputClass}
                placeholder="my-post"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-white/40">
                Short summary
              </span>
              <input
                value={draft.excerpt}
                onChange={(event) => setField('excerpt', event.target.value)}
                className={inputClass}
                placeholder="One line shown on the blog list"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-white/40">
                Blog details
              </span>
              <textarea
                value={draft.content}
                onChange={(event) => setField('content', event.target.value)}
                rows={14}
                className={`${inputClass} resize-y leading-relaxed`}
                placeholder={'Write the full post here.\n\nBlank lines are preserved, so paragraphs read naturally.'}
              />
            </label>
          </div>

          <div className="space-y-4">
            <div>
              <span className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-white/40">
                Thumbnail
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <label
                  className={`rounded-lg border border-white/15 px-4 py-2 text-sm text-white/70 transition-colors hover:border-white/30 hover:text-white ${
                    uploading ? 'pointer-events-none opacity-50' : 'cursor-pointer'
                  }`}
                >
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(event) => {
                      const file = event.target.files?.[0]
                      event.target.value = ''
                      if (file) uploadCover(file)
                    }}
                  />
                  {uploading === 'cover' ? 'Uploading…' : 'Upload thumbnail'}
                </label>
                <input
                  value={draft.cover_image}
                  onChange={(event) => setField('cover_image', event.target.value)}
                  className={`${inputClass} max-w-md flex-1`}
                  placeholder="…or paste an image URL"
                />
              </div>
              {uploadError ? (
                <p className="mt-2 text-sm text-red-200/80">{uploadError}</p>
              ) : null}
              {draft.cover_image ? (
                <div className="mt-3 flex items-center gap-3">
                  <img
                    src={draft.cover_image}
                    alt="Thumbnail preview"
                    className="h-20 w-32 rounded-lg border border-white/10 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setField('cover_image', '')}
                    className="text-sm text-white/40 hover:text-white"
                  >
                    Remove
                  </button>
                </div>
              ) : null}
            </div>

            <div>
              <span className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-white/40">
                Extra images
              </span>
              <label
                className={`inline-block rounded-lg border border-white/15 px-4 py-2 text-sm text-white/70 transition-colors hover:border-white/30 hover:text-white ${
                  uploading ? 'pointer-events-none opacity-50' : 'cursor-pointer'
                }`}
              >
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(event) => {
                    const files = Array.from(event.target.files || [])
                    event.target.value = ''
                    if (files.length) uploadGallery(files)
                  }}
                />
                {uploading === 'images' ? 'Uploading…' : 'Upload images'}
              </label>
              <p className="mt-2 text-xs leading-relaxed text-white/30">
                Uploads use Cloudinary when it is configured; otherwise they are
                stored in your Neon database and served from this site.
              </p>

              {draft.images.length > 0 ? (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {draft.images.map((src, index) => (
                    <div key={`${src}-${index}`} className="group relative overflow-hidden rounded-lg border border-white/10">
                      <img src={src} alt="" className="h-24 w-full object-cover" />
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((current) => ({
                            ...current,
                            images: current.images.filter((_, i) => i !== index),
                          }))
                        }
                        className="absolute right-1.5 top-1.5 rounded bg-black/70 px-2 py-0.5 text-xs text-white/80 opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <label className="flex w-fit cursor-pointer items-center gap-3 rounded-lg border border-white/10 bg-black/20 px-4 py-2.5">
              <input
                type="checkbox"
                checked={draft.published}
                onChange={(event) => setField('published', event.target.checked)}
                className="h-4 w-4 accent-[#f1efea]"
              />
              <span className="text-sm text-white/70">
                Published — visible on the public blog
              </span>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            <button
              type="submit"
              disabled={saving || Boolean(uploading)}
              className="rounded-lg bg-[#f1efea] px-5 py-2.5 text-sm font-semibold text-[#111110] transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {uploading
                ? 'Waiting for upload…'
                : saving
                  ? 'Saving…'
                  : draft.id
                    ? 'Save changes'
                    : 'Create post'}
            </button>
            <button
              type="button"
              onClick={() => {
                setEditorOpen(false)
                setNotice('')
              }}
              className="rounded-lg border border-white/15 px-4 py-2.5 text-sm text-white/60 transition-colors hover:border-white/30 hover:text-white"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-3">
          {listError ? (
            <p className="rounded-lg border border-red-400/20 bg-red-400/5 px-4 py-2.5 text-sm text-red-200/80">
              {listError}
            </p>
          ) : null}

          {loadingPosts ? (
            <div className="space-y-3">
              {[0, 1, 2].map((item) => (
                <div key={item} className="h-20 animate-pulse rounded-xl border border-white/5 bg-white/[0.03]" />
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
              <p className="text-lg font-medium text-white/80">No posts yet</p>
              <p className="mt-2 text-sm text-white/40">
                Create your first post — it will appear on the public blog when published.
              </p>
              <button
                type="button"
                onClick={openNew}
                className="mt-5 rounded-full bg-[#f1efea] px-4 py-2 text-sm font-semibold text-[#111110] transition-opacity hover:opacity-90"
              >
                + New post
              </button>
            </div>
          ) : (
            posts.map((post) => (
              <div
                key={post.id}
                className="flex flex-wrap items-center gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-4"
              >
                <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
                  {post.cover_image ? (
                    <img src={post.cover_image} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-white/20">
                      {post.title?.slice(0, 1)?.toUpperCase() || 'B'}
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-sm font-medium text-white">{post.title}</p>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] ${
                        post.published
                          ? 'bg-emerald-400/10 text-emerald-300/80'
                          : 'bg-amber-400/10 text-amber-300/80'
                      }`}
                    >
                      {post.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-xs text-white/35">
                    /blog/{post.slug} · {formatDate(post.updated_at || post.created_at)}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  {post.published ? (
                    <a
                      href={`/blog/${encodeURIComponent(post.slug)}`}
                      className="rounded-lg px-3 py-1.5 text-sm text-white/50 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      View
                    </a>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => openEdit(post)}
                    className="rounded-lg px-3 py-1.5 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(post)}
                    className="rounded-lg px-3 py-1.5 text-sm text-red-300/60 transition-colors hover:bg-red-400/10 hover:text-red-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </BlogShell>
  )
}
