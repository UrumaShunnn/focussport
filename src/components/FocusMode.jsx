import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import { quotes as ALL_QUOTES } from '../data/quotes.js'

// ── Aurora background ─────────────────────────────────────────────────────────

function Aurora() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      <div className="aurora-blob aurora-1" />
      <div className="aurora-blob aurora-2" />
      <div className="aurora-blob aurora-3" />
    </div>
  )
}

// ── Word-by-word animation ────────────────────────────────────────────────────

function AnimatedWords({ text, animKey }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <span
          key={`${animKey}-${i}`}
          className="inline-block"
          style={{ animation: `fade-in-up 0.4s ${(i * 0.065).toFixed(2)}s ease-out both` }}
        >
          {word}&nbsp;
        </span>
      ))}
    </>
  )
}

// ── Explosion particles ───────────────────────────────────────────────────────

function ExplosionParticles() {
  const particles = useMemo(() =>
    Array.from({ length: 24 }, (_, i) => {
      const angle  = (i / 24) * 360
      const dist   = 22 + Math.random() * 22
      return {
        tx:    `${(Math.cos((angle * Math.PI) / 180) * dist).toFixed(1)}vw`,
        ty:    `${(Math.sin((angle * Math.PI) / 180) * dist).toFixed(1)}vh`,
        size:  5 + Math.round(Math.random() * 10),
        delay: (Math.random() * 0.12).toFixed(3),
        color: Math.random() > 0.5 ? '#7B2FBE' : '#C084FC',
      }
    }), []
  )

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden>
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width:      p.size,
            height:     p.size,
            left:       '50%',
            top:        '50%',
            background: p.color,
            '--tx':     p.tx,
            '--ty':     p.ty,
            animation:  `explode-particle 0.9s ${p.delay}s cubic-bezier(0.1, 0, 0.9, 1) forwards`,
          }}
        />
      ))}
    </div>
  )
}

// ── Step 1 — Objective selection ──────────────────────────────────────────────

const OBJECTIVES = [
  { label: 'Entraînement',         emoji: '🏋️' },
  { label: 'Compétition',          emoji: '🏆' },
  { label: 'Récupération mentale', emoji: '🧘' },
]

function SelectionScreen({ onSelect, onQuit }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-12 px-6">
      <div
        className="flex flex-col items-center gap-3"
        style={{ animation: 'fade-in-up 0.55s ease-out both' }}
      >
        <p className="font-body text-[10px] tracking-[0.35em] uppercase text-white/25">
          Mode Focus
        </p>
        <h1
          className="font-display text-center leading-tight"
          style={{
            fontSize:      'clamp(2.2rem, 6vw, 4.5rem)',
            color:         '#F8F8FF',
            letterSpacing: '0.07em',
          }}
        >
          Quel est ton<br />objectif aujourd'hui ?
        </h1>
      </div>

      <div className="flex flex-col gap-3 w-full max-w-sm">
        {OBJECTIVES.map(({ label, emoji }, i) => (
          <button
            key={label}
            onClick={() => onSelect(label)}
            className="w-full py-5 rounded-2xl font-display text-2xl tracking-wider
                       text-white/75 hover:text-white
                       border border-white/10 hover:border-primary/70
                       hover:bg-primary/15 transition-all duration-300
                       hover:shadow-[0_0_28px_rgba(123,47,190,0.35)]"
            style={{ animation: `fade-in-up 0.5s ${(0.18 + i * 0.12).toFixed(2)}s ease-out both` }}
          >
            <span className="mr-3">{emoji}</span>{label}
          </button>
        ))}
      </div>

      <button
        onClick={onQuit}
        className="font-body text-xs text-white/20 hover:text-white/45 tracking-[0.25em] uppercase transition-colors"
        style={{ animation: 'fade-in-up 0.5s 0.6s ease-out both' }}
      >
        Annuler
      </button>
    </div>
  )
}

// ── Step 2 — Countdown ────────────────────────────────────────────────────────

function CountdownScreen({ count, exploding }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Per-tick violet flash */}
      <div
        key={`flash-${count}`}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'rgba(123,47,190,0.38)',
          animation:  'flash-violet 0.8s ease-out forwards',
        }}
        aria-hidden
      />

      <span
        key={`num-${count}`}
        className="font-display text-white relative z-10 leading-none select-none"
        style={{
          fontSize:   'clamp(8rem, 25vw, 22rem)',
          color:      count <= 3 ? '#C084FC' : '#F8F8FF',
          textShadow: count <= 3 ? '0 0 80px rgba(192,132,252,0.55)' : 'none',
          animation:  count > 0
            ? 'countdown-pulse 1s ease-in-out both'
            : 'fade-in-up 0.3s ease-out both',
        }}
      >
        {count === 0 ? '✦' : count}
      </span>

      {exploding && <ExplosionParticles />}
    </div>
  )
}

// ── Step 3 — Immersive quotes ─────────────────────────────────────────────────

function QuoteScreen({ quote, quoteKey, onNext, onPrev, onQuit, showControls }) {
  const [hovering, setHovering] = useState(false)
  const ctlVisible  = showControls || hovering
  const wordCount   = quote.text.split(' ').length
  const authorDelay = `${Math.min(wordCount * 0.065 + 0.6, 2.2).toFixed(2)}s`

  const hoverProps = {
    onMouseEnter: () => setHovering(true),
    onMouseLeave: () => setHovering(false),
  }

  const ctlStyle = (extraTransform = '') => ({
    opacity:    ctlVisible ? 1 : 0,
    transform:  ctlVisible ? extraTransform || 'none' : `translateY(8px)${extraTransform ? ' ' + extraTransform : ''}`,
    transition: 'opacity 0.3s ease, transform 0.3s ease',
    pointerEvents: 'auto',
  })

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-8 md:px-20">
      <Aurora />

      {/* ── QUIT — top-right, always reachable, 44 × 44 px minimum ── */}
      <button
        onClick={onQuit}
        aria-label="Quitter le mode Focus"
        {...hoverProps}
        className="absolute top-4 right-4 z-40
                   w-11 h-11 min-w-[44px] min-h-[44px] rounded-full
                   flex items-center justify-center
                   border border-white/20 bg-black/30
                   text-white/70 hover:text-white hover:border-white/45 hover:bg-white/10
                   text-lg leading-none
                   transition-colors duration-200"
        style={ctlStyle()}
      >
        ✕
      </button>

      {/* Quote text */}
      <blockquote
        className="relative z-10 font-display text-white text-center leading-tight max-w-5xl"
        style={{ fontSize: 'clamp(1.7rem, 5.2vw, 4.2rem)', letterSpacing: '0.04em' }}
      >
        <AnimatedWords text={quote.text} animKey={quoteKey} />
      </blockquote>

      {/* Author */}
      <p
        key={`author-${quoteKey}`}
        className="relative z-10 font-body font-semibold uppercase tracking-widest mt-10"
        style={{
          color:     '#C084FC',
          fontSize:  'clamp(0.65rem, 1.3vw, 0.9rem)',
          animation: `fade-in-up 0.5s ${authorDelay} ease-out both`,
          opacity:   0,
        }}
      >
        — {quote.author}
        {quote.sport && (
          <span className="ml-2 opacity-45 font-normal normal-case tracking-normal">
            · {quote.sport}
          </span>
        )}
      </p>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/[.06] z-20">
        <div
          key={`bar-${quoteKey}`}
          className="h-full rounded-r-full"
          style={{
            background: 'linear-gradient(90deg, #7B2FBE, #C084FC)',
            animation:  'progress-bar 8s linear forwards',
          }}
        />
      </div>

      {/* ── Prev / Next — bottom-center ── */}
      <div
        className="absolute bottom-7 inset-x-0 flex items-center justify-center gap-6 z-30"
        style={ctlStyle()}
        {...hoverProps}
      >
        <button
          onClick={onPrev}
          aria-label="Citation précédente"
          className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full
                     border border-white/15 text-white/55
                     hover:text-white hover:border-white/40 hover:bg-white/8
                     flex items-center justify-center text-2xl leading-none
                     transition-all duration-200"
        >
          ‹
        </button>

        <button
          onClick={onNext}
          aria-label="Citation suivante"
          className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full
                     border border-white/15 text-white/55
                     hover:text-white hover:border-white/40 hover:bg-white/8
                     flex items-center justify-center text-2xl leading-none
                     transition-all duration-200"
        >
          ›
        </button>
      </div>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

export default function FocusMode({ onClose }) {
  const [step, setStep]           = useState('selection')
  const [countdown, setCountdown] = useState(10)
  const [exploding, setExploding] = useState(false)
  const [quoteIdx, setQuoteIdx]   = useState(
    () => Math.floor(Math.random() * ALL_QUOTES.length)
  )
  const [quoteKey, setQuoteKey]   = useState(0)
  const [showControls, setShowCtl]= useState(false)
  const ctlTimerRef               = useRef(null)

  // ── Cursor auto-hide after 3 s of inactivity ─────────────────────────────
  useEffect(() => {
    let timer
    const show = () => {
      document.body.style.cursor = 'default'
      clearTimeout(timer)
      timer = setTimeout(() => {
        document.body.style.cursor = 'none'
      }, 3000)
    }
    window.addEventListener('mousemove', show)
    return () => {
      window.removeEventListener('mousemove', show)
      document.body.style.cursor = 'default'
      clearTimeout(timer)
    }
  }, [])

  // ── Fullscreen (with fixed-overlay fallback) ──────────────────────────────
  useEffect(() => {
    document.documentElement.requestFullscreen().catch(() => {
      /* fallback: z-[200] fixed overlay already covers everything */
    })

    const onFsChange = () => {
      // Browser Esc exits fullscreen → close FocusMode
      if (!document.fullscreenElement) onClose()
    }
    document.addEventListener('fullscreenchange', onFsChange)

    return () => {
      document.removeEventListener('fullscreenchange', onFsChange)
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const exitFocus = useCallback(() => {
    if (document.fullscreenElement) {
      // fullscreenchange listener will call onClose
      document.exitFullscreen().catch(() => {})
    } else {
      // Fallback overlay: close directly
      onClose()
    }
  }, [onClose])

  // ── Keyboard controls ─────────────────────────────────────────────────────
  useEffect(() => {
    const advance = (dir) => {
      setQuoteIdx(i => (i + dir + ALL_QUOTES.length) % ALL_QUOTES.length)
      setQuoteKey(k => k + 1)
    }

    const handle = (e) => {
      if (step === 'quotes') {
        if (e.code === 'Space' || e.code === 'ArrowRight') {
          e.preventDefault()
          advance(1)
        }
        if (e.code === 'ArrowLeft') {
          e.preventDefault()
          advance(-1)
        }
      }
      // Only handle Esc ourselves in non-fullscreen fallback mode
      if (e.code === 'Escape' && !document.fullscreenElement) exitFocus()
    }

    window.addEventListener('keydown', handle)
    return () => window.removeEventListener('keydown', handle)
  }, [step, exitFocus])

  // ── Countdown ─────────────────────────────────────────────────────────────
  useEffect(() => {
    if (step !== 'countdown') return

    if (countdown === 0) {
      setExploding(true)
      setTimeout(() => {
        setExploding(false)
        setStep('quotes')
        setQuoteKey(k => k + 1)
      }, 950)
      return
    }

    const id = setTimeout(() => {
      if (navigator.vibrate) navigator.vibrate(40)
      setCountdown(c => c - 1)
    }, 1000)

    return () => clearTimeout(id)
  }, [step, countdown])

  // ── Auto-advance quotes every 8 s ─────────────────────────────────────────
  useEffect(() => {
    if (step !== 'quotes') return
    const id = setTimeout(() => {
      setQuoteIdx(i => (i + 1) % ALL_QUOTES.length)
      setQuoteKey(k => k + 1)
    }, 8000)
    return () => clearTimeout(id)
  }, [step, quoteKey])

  // ── Controls visibility on activity ──────────────────────────────────────
  const flashControls = useCallback(() => {
    setShowCtl(true)
    if (ctlTimerRef.current) clearTimeout(ctlTimerRef.current)
    ctlTimerRef.current = setTimeout(() => setShowCtl(false), 2500)
  }, [])

  const navigate = useCallback((dir) => {
    setQuoteIdx(i => (i + dir + ALL_QUOTES.length) % ALL_QUOTES.length)
    setQuoteKey(k => k + 1)
  }, [])

  const selectObjective = (obj) => {
    if (obj === 'Compétition') {
      setStep('countdown')
    } else {
      setStep('quotes')
      setQuoteKey(k => k + 1)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[200] overflow-hidden"
      style={{ background: '#000' }}
      onMouseMove={step === 'quotes' ? flashControls : undefined}
      onTouchStart={step === 'quotes' ? flashControls : undefined}
    >
      {step === 'selection' && (
        <SelectionScreen onSelect={selectObjective} onQuit={exitFocus} />
      )}

      {step === 'countdown' && (
        <CountdownScreen count={countdown} exploding={exploding} />
      )}

      {step === 'quotes' && (
        <QuoteScreen
          quote={ALL_QUOTES[quoteIdx]}
          quoteKey={quoteKey}
          onNext={() => navigate(1)}
          onPrev={() => navigate(-1)}
          onQuit={exitFocus}
          showControls={showControls}
        />
      )}
    </div>
  )
}
