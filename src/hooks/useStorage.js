import { useState, useEffect } from 'react'

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem('dilo_favorites')
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('dilo_favorites', JSON.stringify(favorites))
  }, [favorites])

  const toggle = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    )
  }

  return { favorites, toggle }
}

export function useRecentPracticed() {
  const [recent, setRecent] = useState(() => {
    try {
      const stored = localStorage.getItem('dilo_recent')
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('dilo_recent', JSON.stringify(recent))
  }, [recent])

  const addRecent = (id) => {
    setRecent((prev) => {
      const filtered = prev.filter((r) => r !== id)
      return [id, ...filtered].slice(0, 20)
    })
  }

  return { recent, addRecent }
}
