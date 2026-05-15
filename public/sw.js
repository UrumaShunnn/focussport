/* FocusSport Service Worker — offline-first strategy */

const CACHE_VERSION = 'v1'
const CACHE_NAME    = `focussport-${CACHE_VERSION}`

/* Assets that must be available offline from the first install */
const PRECACHE_URLS = ['/']

/* ── Install: precache the shell ───────────────────────────────────────────── */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  )
})

/* ── Activate: purge old caches ────────────────────────────────────────────── */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('focussport-') && k !== CACHE_NAME)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

/* ── Fetch: route-based strategies ─────────────────────────────────────────── */
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  /* Ignore non-GET and browser-extension requests */
  if (request.method !== 'GET' || !url.protocol.startsWith('http')) return

  /* Google Fonts — cache-first (fonts don't change) */
  if (url.hostname === 'fonts.gstatic.com' || url.hostname === 'fonts.googleapis.com') {
    event.respondWith(cacheFirst(request))
    return
  }

  /* Static assets (.js .css .woff .svg .png .jpg .ico) — cache-first */
  if (/\.(js|css|woff2?|ttf|svg|png|jpe?g|ico|webp)(\?.*)?$/.test(url.pathname)) {
    event.respondWith(cacheFirst(request))
    return
  }

  /* HTML navigation — stale-while-revalidate so the shell is always fresh */
  if (request.mode === 'navigate') {
    event.respondWith(staleWhileRevalidate(request, '/'))
    return
  }

  /* Everything else — network with cache fallback */
  event.respondWith(
    fetch(request).catch(() => caches.match(request)),
  )
})

/* ── Helpers ────────────────────────────────────────────────────────────────── */

async function cacheFirst(request) {
  const cached = await caches.match(request)
  if (cached) return cached

  const response = await fetch(request)
  if (response.ok) {
    const cache = await caches.open(CACHE_NAME)
    cache.put(request, response.clone())
  }
  return response
}

async function staleWhileRevalidate(request, fallbackUrl) {
  const cache  = await caches.open(CACHE_NAME)
  const cached = await cache.match(request) ?? await cache.match(fallbackUrl)

  const networkPromise = fetch(request).then((response) => {
    if (response.ok) cache.put(request, response.clone())
    return response
  })

  /* Return cached immediately; update cache in the background */
  return cached || networkPromise
}
