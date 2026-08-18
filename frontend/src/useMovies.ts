import { useState, useEffect } from 'react'

export interface Movie {
  id: number
  title: string
  year: number
  genre: string
  synopsis: string
  posterUrl: string
  likes: number
}

interface UseMoviesReturn {
  movies: Movie[]
  loading: boolean
  error: string | null
  likeMovie: (id: number) => Promise<void>
  refetch: () => Promise<void>
}

const API_URL = import.meta.env.VITE_API_URL

export function useMovies(): UseMoviesReturn {
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchMovies = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_URL}/movies`)
      if (!res.ok) throw new Error('Error al obtener las películas')
      const data: Movie[] = await res.json()
      setMovies(data)
    } catch {
      setError('Lo sentimos, no pudimos cargar las películas. Intentá de nuevo más tarde.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMovies()
  }, [])

  const likeMovie = async (id: number) => {
    try {
      const res = await fetch(`${API_URL}/movies/${id}/like`, { method: 'PATCH' })
      if (!res.ok) throw new Error('Error al dar like')
      const updated: Movie = await res.json()
      setMovies(prev => prev.map(m => (m.id === id ? updated : m)))
    } catch {
      console.error('No se pudo dar like')
    }
  }

  return { movies, loading, error, likeMovie, refetch: fetchMovies }
}
