import { useState, useMemo } from 'react'
import { quotes as allQuotes } from '../data/quotes'

export const CATEGORIES = [
  'Tout',
  'Mental',
  'Dépassement',
  'Équipe',
  'Champions',
  'Échec & Rebond',
]

export function useQuotes() {
  const [activeCategory, setActiveCategory] = useState('Tout')
  const [searchQuery, setSearchQuery]       = useState('')

  const filteredQuotes = useMemo(() => {
    let result = allQuotes

    if (activeCategory !== 'Tout') {
      result = result.filter(q => q.category === activeCategory)
    }

    const term = searchQuery.trim().toLowerCase()
    if (term) {
      result = result.filter(
        q =>
          q.text.toLowerCase().includes(term) ||
          q.author.toLowerCase().includes(term),
      )
    }

    return result
  }, [activeCategory, searchQuery])

  return {
    filteredQuotes,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
  }
}
