import { useState, useEffect, useRef } from 'react'
import Button from './Button'
import Badge from './Badge'
import { useFavorites } from '../hooks/useFavorites.jsx'

function textSizeClass(len) {
  if (len < 70)  return 'text-4xl sm:text-5xl md:text-6xl'
  if (len < 130) return 'text-3xl sm:text-4xl md:text-5xl'
  return 'text-2xl sm:text-3xl md:text-4xl'
}

export default function QuoteCarousel({ quotes = [] }) {
  const [index, setIndex]     = useState(0)
  const [animKey, setAnimKey] = useState(0)
  const isPaused              = useRef(false)
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()
  const total                 = quotes.length

  // Reset to first quote whenever the filtered list changes
  useEffect(() => {
    setIndex(0)
    setAnimKey(k => k + 1)
  }, [quotes])

  // Auto-advance: functional setState is safe with empty deps array
  useEffect(() => {
    const id = setInterval(() => {
      if (isPaused.current || total === 0) return
      setIndex(i => (i + 1) % total)
      setAnimKey(k => k + 1)
    }, 5000)
    return () => clearInterval(id)
  }, [total])

  const navigate = (dir) => {
    if (total === 0) return
    setIndex(i => (i + dir + total) % total)
    setAnimKey(k => k + 1)
  }

  const goTo = (i) => {
    setIndex(i)
    setAnimKey(k => k + 1)
  }

  const toggleSave = () => {
    if (total === 0) return
    const quote = quotes[index]
    isFavorite(quote.id) ? removeFavorite(quote.id) : addFavorite(quote)
  }

  // ── Empty state ──────────────────────────────────────────────────────────────
  if (total === 0) {
    return (
      <section
        id="carousel"
        className="relative min-h-[60vh] bg-background flex flex-col items-center justify-center px-6 py-24"
      >
        <div className="text-center flex flex-col items-center gap-4">
          <span className="font-display text-8xl text-primary/20">?</span>
          <p className="font-display text-3xl text-foreground/40 tracking-wide">
            Aucune citation trouvée
          </p>
          <p className="font-body text-sm text-gray-600">
            Essayez un autre filtre ou terme de recherche
          </p>
        </div>
      </section>
    )
  }

  const quote   = quotes[index]
  const isSaved = isFavorite(quote.id)

  return (
    <section
      id="carousel"
      className="relative min-h-screen bg-background flex flex-col items-center justify-center overflow-hidden px-6 py-24"
      onMouseEnter={() => { isPaused.current = true  }}
      onMouseLeave={() => { isPaused.current = false }}
    >
      {/* Decorative giant opening quote mark */}
      <div
        aria-hidden
        className="absolute top-8 left-4 font-display text-primary/[.07] select-none pointer-events-none leading-none"
        style={{ fontSize: 'clamp(10rem, 22vw, 20rem)' }}
      >
        "
      </div>
      <div
        aria-hidden
        className="absolute bottom-8 right-4 font-display text-primary/[.07] select-none pointer-events-none leading-none"
        style={{ fontSize: 'clamp(10rem, 22vw, 20rem)' }}
      >
        "
      </div>

      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 50% 50%, rgba(123,47,190,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Card */}
      <div className="relative z-10 max-w-4xl w-full flex flex-col items-center gap-8 text-center">

        {/* Sport badge */}
        <div key={`badge-${animKey}`} style={{ animation: 'fade-in-up 0.4s ease-out both' }}>
          <Badge label={quote.sport} />
        </div>

        {/* Quote text */}
        <blockquote
          key={`quote-${animKey}`}
          className={`font-display ${textSizeClass(quote.text.length)} text-foreground leading-tight tracking-wide max-w-3xl`}
          style={{ animation: 'fade-in-up 0.5s 0.08s ease-out both' }}
        >
          {quote.text}
        </blockquote>

        {/* Author + animated underline */}
        <div
          key={`author-${animKey}`}
          className="flex flex-col items-center gap-3"
          style={{ animation: 'fade-in-up 0.5s 0.18s ease-out both' }}
        >
          <span className="font-body font-semibold text-foreground/80 text-lg tracking-widest uppercase">
            — {quote.author}
          </span>
          <div
            key={`line-${animKey}`}
            className="h-px w-24 bg-gradient-to-r from-primary via-secondary to-accent"
            style={{ animation: 'expand-line 0.7s 0.35s ease-out both', transformOrigin: 'left center' }}
          />
        </div>

        {/* Prev / Dots / Next */}
        <div
          key={`controls-${animKey}`}
          className="flex items-center gap-5"
          style={{ animation: 'fade-in-up 0.5s 0.28s ease-out both' }}
        >
          <button
            onClick={() => navigate(-1)}
            aria-label="Citation précédente"
            className="w-11 h-11 rounded-full border border-secondary/30 text-secondary text-2xl
                       hover:bg-secondary/10 hover:border-secondary hover:text-accent
                       transition-all duration-200 flex items-center justify-center leading-none"
          >
            ‹
          </button>

          {/* Dots */}
          <div className="flex items-center gap-1.5 flex-wrap justify-center max-w-[200px]">
            {quotes.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Citation ${i + 1}`}
                className="rounded-full transition-all duration-300 focus:outline-none"
                style={{
                  width:           i === index ? 10 : 5,
                  height:          i === index ? 10 : 5,
                  backgroundColor: i === index ? 'var(--color-accent)' : 'rgba(255,255,255,0.18)',
                  boxShadow:       i === index ? '0 0 6px 2px rgba(192,132,252,0.5)' : 'none',
                }}
              />
            ))}
          </div>

          <button
            onClick={() => navigate(1)}
            aria-label="Citation suivante"
            className="w-11 h-11 rounded-full border border-secondary/30 text-secondary text-2xl
                       hover:bg-secondary/10 hover:border-secondary hover:text-accent
                       transition-all duration-200 flex items-center justify-center leading-none"
          >
            ›
          </button>
        </div>

        {/* Save + counter */}
        <div className="flex items-center gap-4">
          <Button variant={isSaved ? 'primary' : 'ghost'} size="sm" onClick={toggleSave}>
            {isSaved ? '❤ Sauvegardé' : '♡ Sauvegarder'}
          </Button>
        </div>

        {/* Position */}
        <p className="font-body text-xs text-gray-600 tracking-widest">
          {index + 1} / {total}
        </p>
      </div>
    </section>
  )
}
