import { useState, useRef } from 'react'

const SPORTS = [
  'Basketball', 'Football', 'Tennis', 'Boxe',
  'Athlétisme', 'Natation', 'F1', 'Cyclisme',
  'Hockey', 'Rugby', 'Gym', 'MMA',
]

function moodInfo(v) {
  if (v <= 2)  return { label: 'À plat',      emoji: '😴', color: '#60a5fa' }
  if (v <= 4)  return { label: 'Fatigué(e)',  emoji: '😐', color: '#94a3b8' }
  if (v <= 6)  return { label: 'Correct',     emoji: '⚡', color: '#a78bfa' }
  if (v <= 8)  return { label: 'Motivé(e)',   emoji: '💪', color: '#a855f7' }
  if (v <= 9)  return { label: 'Déterminé(e)',emoji: '🔥', color: '#c084fc' }
  return               { label: 'En feu !',   emoji: '🚀', color: '#f97316' }
}

const BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

export default function AICoach() {
  const [sport, setSport]   = useState('Basketball')
  const [mood, setMood]     = useState(7)
  const [goal, setGoal]     = useState('')
  const [response, setResp] = useState('')
  const [streaming, setStr] = useState(false)
  const [error, setError]   = useState(null)
  const abortRef            = useRef(null)

  const info    = moodInfo(mood)
  const hasResp = response.length > 0 || !!error

  const generate = async () => {
    if (!goal.trim() || streaming) return

    if (abortRef.current) abortRef.current.abort()
    const ctrl = new AbortController()
    abortRef.current = ctrl

    setResp('')
    setError(null)
    setStr(true)

    try {
      const res = await fetch(`${BASE}/api/ai/coach`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ sport, mood, goal }),
        signal:  ctrl.signal,
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error ?? `Erreur ${res.status}`)
      }

      const reader  = res.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const raw = decoder.decode(value, { stream: true })
        for (const line of raw.split('\n')) {
          if (!line.startsWith('data: ')) continue
          const payload = line.slice(6).trim()
          if (payload === '[DONE]') break
          try {
            const { text, error: e } = JSON.parse(payload)
            if (e) throw new Error(e)
            if (text) setResp(p => p + text)
          } catch { /* ignore malformed chunk */ }
        }
      }
    } catch (err) {
      if (err.name !== 'AbortError') setError(err.message)
    } finally {
      setStr(false)
    }
  }

  const sliderPct = ((mood - 1) / 9 * 100).toFixed(1)

  return (
    <section
      id="ai-coach"
      className="relative bg-background overflow-hidden px-6 py-20"
    >
      {/* Background glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 110%, rgba(123,47,190,0.10) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col gap-10">

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div className="text-center flex flex-col gap-2">
          <p className="font-body text-[10px] text-secondary tracking-[0.25em] uppercase">
            Propulsé par Claude IA
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-gradient tracking-wide">
            AI Coach
          </h2>
          <p className="font-body text-sm text-gray-500 max-w-md mx-auto">
            Un message de feu généré pour toi, adapté à ton sport, ton humeur et ton objectif du jour.
          </p>
        </div>

        {/* ── Form card ──────────────────────────────────────────────────── */}
        <div
          className="rounded-2xl border border-white/[.07] p-6 md:p-8 flex flex-col gap-7"
          style={{ background: 'rgba(14,14,22,0.85)' }}
        >

          {/* Sport */}
          <div className="flex flex-col gap-3">
            <label className="font-body text-[10px] text-gray-500 tracking-[0.2em] uppercase">
              Ton sport
            </label>
            <div className="flex flex-wrap gap-2">
              {SPORTS.map(s => (
                <button
                  key={s}
                  onClick={() => setSport(s)}
                  className={`px-3 py-1.5 rounded-full font-body text-xs font-medium
                              transition-all duration-200
                    ${sport === s
                      ? 'bg-primary text-white shadow-[0_0_12px_rgba(123,47,190,0.5)]'
                      : 'bg-white/[.04] text-gray-400 border border-white/[.06] hover:text-foreground hover:bg-white/[.08]'
                    }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Mood slider */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <label className="font-body text-[10px] text-gray-500 tracking-[0.2em] uppercase">
                Humeur du moment
              </label>
              <span
                className="font-body text-sm font-semibold transition-colors duration-300"
                style={{ color: info.color }}
              >
                {info.emoji}&nbsp;{info.label}&nbsp;·&nbsp;{mood}/10
              </span>
            </div>
            <input
              type="range"
              min="1" max="10"
              value={mood}
              onChange={e => setMood(Number(e.target.value))}
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right,
                  ${info.color} 0%,
                  ${info.color} ${sliderPct}%,
                  rgba(255,255,255,0.10) ${sliderPct}%,
                  rgba(255,255,255,0.10) 100%)`,
                accentColor: info.color,
              }}
            />
            <div className="flex justify-between font-body text-[10px] text-gray-700 select-none">
              <span>😴 Épuisé</span>
              <span>🚀 En feu</span>
            </div>
          </div>

          {/* Goal input */}
          <div className="flex flex-col gap-3">
            <label className="font-body text-[10px] text-gray-500 tracking-[0.2em] uppercase">
              Objectif du jour
            </label>
            <input
              type="text"
              value={goal}
              onChange={e => setGoal(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && generate()}
              placeholder="Ex : battre mon record au squat, finir les 10 km…"
              maxLength={120}
              className="w-full rounded-xl px-4 py-3 font-body text-sm text-foreground
                         bg-white/[.04] border border-white/[.07]
                         focus:outline-none focus:border-secondary/50
                         placeholder:text-gray-700 transition-colors"
            />
          </div>

          {/* Generate button */}
          <button
            onClick={generate}
            disabled={streaming || !goal.trim()}
            className="w-full py-3.5 rounded-xl font-display text-xl tracking-wider text-white
                       bg-primary hover:bg-secondary
                       disabled:opacity-40 disabled:cursor-not-allowed
                       transition-all duration-200
                       hover:shadow-[0_0_24px_rgba(123,47,190,0.45)]"
          >
            {streaming ? '⚡ Génération…' : '⚡ Générer mon message'}
          </button>
        </div>

        {/* ── Response ───────────────────────────────────────────────────── */}
        {hasResp && (
          <div
            className="relative rounded-2xl border border-secondary/20 overflow-hidden
                       px-6 py-8 md:px-10 md:py-10"
            style={{
              background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(123,47,190,0.10) 0%, rgba(14,14,22,0.90) 100%)',
              animation:  'fade-in-up 0.35s ease-out both',
            }}
          >
            {/* Decorative quote */}
            <span
              aria-hidden
              className="absolute -top-6 -left-1 font-display text-primary/[.07] select-none pointer-events-none leading-none"
              style={{ fontSize: '11rem' }}
            >
              "
            </span>

            {error ? (
              <p className="font-body text-sm text-red-400 relative z-10">{error}</p>
            ) : (
              <p
                className="font-display text-2xl md:text-3xl text-foreground leading-snug tracking-wide relative z-10"
                style={{ whiteSpace: 'pre-wrap' }}
              >
                {response}
                {streaming && (
                  <span
                    className="inline-block w-[3px] h-7 bg-accent ml-0.5 align-middle rounded-sm"
                    style={{ animation: 'blink-cursor 0.75s step-end infinite' }}
                  />
                )}
              </p>
            )}

            {/* Regenerate */}
            {!streaming && (response || error) && (
              <button
                onClick={generate}
                className="mt-7 font-body text-xs text-secondary hover:text-accent
                           border border-secondary/25 hover:border-accent/40
                           rounded-lg px-4 py-2 transition-all duration-200
                           hover:bg-secondary/5 relative z-10"
              >
                ↺ Regénérer
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
