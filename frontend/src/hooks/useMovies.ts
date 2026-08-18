import { useState, useEffect } from 'react';
import type { Movie } from '../types/movie';

const API_URL = import.meta.env.VITE_API_URL;

export function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${API_URL}/movies`);
      if (!res.ok) throw new Error(`Error ${res.status}`);
      const data: Movie[] = await res.json();
      setMovies(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Error desconocido',
      );
    } finally {
      setLoading(false);
    }
  };

  const likeMovie = async (id: number) => {
    try {
      const res = await fetch(`${API_URL}/movies/${id}/like`, {
        method: 'PATCH',
      });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      const updated: Movie = await res.json();
      setMovies((prev) =>
        prev.map((m) => (m.id === updated.id ? updated : m)),
      );
    } catch (err) {
      console.error('Error liking movie:', err);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  return { movies, loading, error, likeMovie, retry: fetchMovies };
}
