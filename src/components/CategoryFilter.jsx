import { CATEGORIES } from '../hooks/useQuotes'

function SearchIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="w-4 h-4"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function ClearIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5" aria-hidden>
      <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
    </svg>
  )
}

export default function CategoryFilter({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  resultCount,
}) {
  return (
    <div className="sticky top-14 z-20 bg-background/90 backdrop-blur-md border-b border-white/5 px-4 py-4">
      <div className="max-w-4xl mx-auto flex flex-col gap-4">

        {/* Search bar */}
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
            <SearchIcon />
          </span>

          <input
            type="text"
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            placeholder="Rechercher une citation ou un athlète…"
            className="w-full bg-white/[.04] border border-white/10 rounded-xl
                       pl-10 pr-10 py-2.5 font-body text-sm text-foreground
                       placeholder-gray-500
                       focus:outline-none focus:border-secondary/50 focus:bg-white/[.06]
                       transition-all duration-200"
          />

          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              aria-label="Effacer la recherche"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500
                         hover:text-foreground transition-colors duration-150"
            >
              <ClearIcon />
            </button>
          )}
        </div>

        {/* Category pills + result count */}
        <div className="flex items-center justify-between gap-4">
          {/* Scrollable pills */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5 flex-1">
            {CATEGORIES.map(cat => {
              const isActive = cat === activeCategory
              return (
                <div key={cat} className="relative flex flex-col items-center shrink-0">
                  <button
                    onClick={() => onCategoryChange(cat)}
                    className={[
                      'px-4 py-1.5 rounded-full border font-body text-sm font-semibold tracking-wide',
                      'whitespace-nowrap transition-all duration-200 focus:outline-none',
                      isActive
                        ? 'bg-primary border-primary text-foreground shadow-lg shadow-primary/25'
                        : 'bg-transparent border-secondary/40 text-secondary/80',
                      !isActive && 'hover:bg-primary/15 hover:border-secondary hover:text-secondary',
                    ].join(' ')}
                  >
                    {cat}
                  </button>

                  {/* Animated underline */}
                  <div
                    className="h-0.5 rounded-full bg-accent mt-1 transition-all duration-300"
                    style={{ width: isActive ? '60%' : '0%' }}
                  />
                </div>
              )
            })}
          </div>

          {/* Result count */}
          {(activeCategory !== 'Tout' || searchQuery) && (
            <span className="shrink-0 font-body text-xs text-gray-500 whitespace-nowrap">
              {resultCount} résultat{resultCount !== 1 ? 's' : ''}
            </span>
          )}
        </div>

      </div>
    </div>
  )
}
