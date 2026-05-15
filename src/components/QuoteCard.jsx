import { useState } from 'react'
import Badge from './Badge'
import Button from './Button'
import { generateStoryImage } from '../utils/generateStory'

export default function QuoteCard({ quote, onRemove }) {
  const [sharing, setSharing] = useState(false)

  const handleShare = async () => {
    setSharing(true)
    try {
      await generateStoryImage(quote)
    } catch (err) {
      console.error('Génération de l\'image échouée :', err)
    } finally {
      setSharing(false)
    }
  }

  return (
    <article
      className="group flex flex-col gap-4 p-6 rounded-2xl
                 bg-[#12121A] border border-secondary/[.12]
                 hover:border-secondary/40 hover:-translate-y-1.5
                 hover:shadow-xl hover:shadow-primary/10
                 transition-all duration-300"
    >
      {/* Top row: badge + remove */}
      <div className="flex items-start justify-between gap-2">
        <Badge label={quote.sport} />
        <button
          onClick={() => onRemove(quote.id)}
          aria-label="Retirer des favoris"
          className="text-gray-600 hover:text-red-400 transition-colors duration-150 shrink-0 mt-0.5"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
            <path d="M5.28 4.22a.75.75 0 0 0-1.06 1.06L6.94 8l-2.72 2.72a.75.75 0 1 0 1.06 1.06L8 9.06l2.72 2.72a.75.75 0 1 0 1.06-1.06L9.06 8l2.72-2.72a.75.75 0 0 0-1.06-1.06L8 6.94 5.28 4.22Z" />
          </svg>
        </button>
      </div>

      {/* Quote text */}
      <blockquote className="font-display text-xl md:text-2xl text-foreground leading-tight tracking-wide flex-1">
        {quote.text}
      </blockquote>

      {/* Author */}
      <div className="flex flex-col gap-2">
        <p className="font-body text-sm text-foreground/50 tracking-widest uppercase">
          — {quote.author}
        </p>
        <div className="h-px w-12 bg-gradient-to-r from-primary to-secondary rounded-full" />
      </div>

      {/* Actions */}
      <div className="pt-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleShare}
          disabled={sharing}
          className="w-full justify-center"
        >
          {sharing
            ? '⏳ Génération…'
            : '↗ Partager en story'}
        </Button>
      </div>
    </article>
  )
}
