import { useState } from 'react'
import { Heart, Loader2 } from 'lucide-react'
import type { Movie } from './useMovies'

interface MovieCardProps {
  movie: Movie
  onLike: (id: number) => Promise<void>
}

export function MovieCard({ movie, onLike }: MovieCardProps) {
  const [liking, setLiking] = useState(false)

  const handleLike = async () => {
    if (liking) return
    setLiking(true)
    await onLike(movie.id)
    setLiking(false)
  }

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">
      {/* Poster */}
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-200">
        <img
          src={movie.posterUrl}
          alt={`Poster de ${movie.title}`}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
        {/* Genre badge */}
        <span className="absolute top-3 left-3 bg-black/60 text-white text-xs font-medium px-2.5 py-1 rounded-full backdrop-blur-sm">
          {movie.genre}
        </span>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-gray-900 font-semibold text-base leading-snug">{movie.title}</h2>
          <span className="text-gray-400 text-sm shrink-0">{movie.year}</span>
        </div>

        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-1">
          {movie.synopsis}
        </p>

        {/* Like button */}
        <button
          id={`like-btn-${movie.id}`}
          onClick={handleLike}
          disabled={liking}
          className="mt-2 flex items-center justify-center gap-2 w-full py-2 rounded-xl bg-rose-50 text-rose-500 font-medium text-sm hover:bg-rose-100 active:scale-95 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {liking ? (
            <Loader2 className="w-4 h-4 animate-spin text-rose-500" />
          ) : (
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
          )}
          <span>{movie.likes} {movie.likes === 1 ? 'like' : 'likes'}</span>
        </button>
      </div>
    </div>
  )
}
