import { createContext, useContext, useState, useEffect } from 'react'

const STORAGE_KEY = 'focussport_favorites'

function loadFromStorage() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
  } catch {
    return []
  }
}

export const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(loadFromStorage)

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  const addFavorite = (quote) =>
    setFavorites(prev =>
      prev.some(q => q.id === quote.id) ? prev : [...prev, quote],
    )

  const removeFavorite = (id) =>
    setFavorites(prev => prev.filter(q => q.id !== id))

  const isFavorite = (id) => favorites.some(q => q.id === id)

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}
