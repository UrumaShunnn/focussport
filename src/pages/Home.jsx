import { lazy, Suspense } from 'react'
import { useQuotes } from '../hooks/useQuotes'
import HeroSection from '../components/HeroSection'
import CategoryFilter from '../components/CategoryFilter'
import AICoach from '../components/AICoach'

const QuoteCarousel = lazy(() => import('../components/QuoteCarousel'))

function CarouselLoader() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <span
        className="font-display text-3xl text-primary/20 tracking-widest"
        style={{ animation: 'fade-in-up 0.3s ease-out both' }}
      >
        •••
      </span>
    </div>
  )
}

export default function Home() {
  const {
    filteredQuotes,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
  } = useQuotes()

  return (
    <main className="pt-14">
      <HeroSection />
      <CategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        resultCount={filteredQuotes.length}
      />
      <Suspense fallback={<CarouselLoader />}>
        <QuoteCarousel quotes={filteredQuotes} />
      </Suspense>

      {/* Séparateur */}
      <div className="max-w-3xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-white/[.07] to-transparent" />
      </div>

      <AICoach />
    </main>
  )
}
