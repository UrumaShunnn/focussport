import { Fragment, useEffect, useState } from 'react'
import Button from './Button'

/* Fewer particles on mobile (small screens clip content) — show all on desktop */
const PARTICLES = [
  { size: 5,  top: '10%', left: '6%',  delay: '0s',   dur: '9s',  color: '#A855F7' },
  { size: 9,  top: '26%', left: '19%', delay: '1.3s', dur: '11s', color: '#7B2FBE' },
  { size: 4,  top: '63%', left: '3%',  delay: '2.6s', dur: '7s',  color: '#C084FC' },
  { size: 8,  top: '80%', left: '14%', delay: '0.8s', dur: '10s', color: '#A855F7' },
  { size: 13, top: '7%',  left: '43%', delay: '3.1s', dur: '12s', color: '#7B2FBE' },
  { size: 5,  top: '73%', left: '53%', delay: '1.9s', dur: '8s',  color: '#C084FC' },
  { size: 8,  top: '37%', left: '79%', delay: '0.4s', dur: '13s', color: '#A855F7' },
  { size: 6,  top: '88%', left: '67%', delay: '2.2s', dur: '9s',  color: '#7B2FBE' },
  { size: 12, top: '17%', left: '91%', delay: '1.6s', dur: '10s', color: '#C084FC' },
  { size: 4,  top: '51%', left: '95%', delay: '3.6s', dur: '7s',  color: '#A855F7' },
  { size: 10, top: '69%', left: '34%', delay: '1s',   dur: '11s', color: '#7B2FBE' },
  { size: 6,  top: '31%', left: '57%', delay: '2.9s', dur: '8s',  color: '#C084FC' },
  { size: 7,  top: '47%', left: '28%', delay: '0.6s', dur: '10s', color: '#A855F7' },
  { size: 3,  top: '84%', left: '81%', delay: '4s',   dur: '6s',  color: '#C084FC' },
]

function CountUp({ target, suffix = '' }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 1800
    let startTime = null
    let raf

    const animate = (ts) => {
      if (!startTime) startTime = ts
      const progress = Math.min((ts - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) raf = requestAnimationFrame(animate)
    }

    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [target])

  return <>{count}{suffix}</>
}

const STATS = [
  { key: 'citations', number: 500,  suffix: '+', label: 'Citations' },
  { key: 'sports',    number: 20,   suffix: '+', label: 'Sports'    },
  { key: 'pros',      number: null, suffix: null, label: 'Par des pros' },
]

function scrollToCarousel() {
  const el = document.getElementById('carousel')
  if (!el) return
  const navH = 56 // h-14 Navbar
  const top  = el.getBoundingClientRect().top + window.scrollY - navH
  window.scrollTo({ top, behavior: 'smooth' })
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background px-4">

      {/* Animated particles */}
      {PARTICLES.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width:           p.size,
            height:          p.size,
            top:             p.top,
            left:            p.left,
            backgroundColor: p.color,
            animation:       `particle-float ${p.dur} ${p.delay} ease-in-out infinite`,
            boxShadow:       `0 0 ${p.size * 2}px ${p.size}px ${p.color}55`,
          }}
        />
      ))}

      {/* Soft center radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 48%, rgba(123,47,190,0.18) 0%, transparent 70%)',
        }}
      />

      {/* Main content */}
      <div
        className="relative z-10 flex flex-col items-center text-center gap-5 sm:gap-6 max-w-5xl w-full px-2"
        style={{ animation: 'fade-in-up 0.8s ease-out both' }}
      >
        <h1 className="font-display text-6xl sm:text-7xl md:text-9xl leading-none tracking-wider text-gradient">
          ÉLÈVE TON NIVEAU
        </h1>

        <p className="font-body text-gray-400 text-lg sm:text-xl max-w-lg leading-relaxed">
          Les citations qui ont fait les champions
        </p>

        <Button
          variant="primary"
          size="lg"
          onClick={scrollToCarousel}
        >
          Voir les citations →
        </Button>
      </div>

      {/* Bottom counters — flex-wrap so they never overflow on small screens */}
      <div className="absolute bottom-8 left-0 right-0 z-10 flex justify-center items-center flex-wrap gap-x-4 gap-y-3 sm:gap-x-10 md:gap-x-16 px-6">
        {STATS.map((stat, i) => (
          <Fragment key={stat.key}>
            {i > 0 && (
              <div className="hidden sm:block w-px h-8 bg-white/10 shrink-0" />
            )}
            <div className="flex flex-col items-center gap-1">
              <span className="font-display text-3xl sm:text-4xl md:text-5xl text-accent leading-none">
                {stat.number !== null
                  ? <CountUp target={stat.number} suffix={stat.suffix} />
                  : '✓'}
              </span>
              <span className="font-body text-[10px] sm:text-xs text-gray-500 tracking-wider uppercase text-center leading-tight">
                {stat.label}
              </span>
            </div>
          </Fragment>
        ))}
      </div>

    </section>
  )
}
