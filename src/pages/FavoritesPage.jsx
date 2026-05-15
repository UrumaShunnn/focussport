import { Link } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites.jsx'
import QuoteCard from '../components/QuoteCard'
import Button from '../components/Button'

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] gap-8 px-6 text-center">
      <div
        className="font-display text-[clamp(8rem,20vw,14rem)] text-primary/[.08] leading-none select-none"
        aria-hidden
      >
        ❤
      </div>

      <div className="flex flex-col items-center gap-4 max-w-md -mt-8">
        <h2 className="font-display text-5xl md:text-6xl text-gradient tracking-wide leading-tight">
          Tes favoris<br />t'attendent
        </h2>
        <p className="font-body text-gray-400 text-lg leading-relaxed">
          Sauvegarde les citations qui t'élèvent. Retrouve-les ici à tout moment pour alimenter ta flamme.
        </p>
        <Link to="/">
          <Button variant="primary" size="lg" className="mt-2">
            Découvrir les citations →
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites()

  return (
    <main className="min-h-screen bg-background pt-14">

      {favorites.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="max-w-6xl mx-auto px-4 py-12">

          {/* Header */}
          <div className="mb-10 flex flex-col gap-1">
            <h1 className="font-display text-6xl md:text-7xl text-gradient tracking-wide">
              Mes Favoris
            </h1>
            <p className="font-body text-gray-500">
              {favorites.length} citation{favorites.length > 1 ? 's' : ''} sauvegardée{favorites.length > 1 ? 's' : ''}
            </p>
          </div>

          {/* Grid */}
          <div
            className="grid gap-4"
            style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))' }}
          >
            {favorites.map(quote => (
              <QuoteCard
                key={quote.id}
                quote={quote}
                onRemove={removeFavorite}
              />
            ))}
          </div>

        </div>
      )}
    </main>
  )
}
