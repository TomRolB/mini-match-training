import { useState } from 'react'
import { Heart, Loader2, Calendar } from 'lucide-react'
import type { Movie } from './useMovies'

interface MovieCardProps {
  movie: Movie
  onLike: (id: number) => Promise<void>
}

// Genre color mappings for a vibrant look
const GENRE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Acción: { bg: 'bg-amber-500/15', text: 'text-amber-400', border: 'border-amber-500/30' },
  Aventura: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  'Ciencia Ficción': { bg: 'bg-cyan-500/15', text: 'text-cyan-400', border: 'border-cyan-500/30' },
  Drama: { bg: 'bg-purple-500/15', text: 'text-purple-400', border: 'border-purple-500/30' },
  Crimen: { bg: 'bg-red-500/15', text: 'text-red-400', border: 'border-red-500/30' },
  Romance: { bg: 'bg-pink-500/15', text: 'text-pink-400', border: 'border-pink-500/30' },
  Animación: { bg: 'bg-orange-500/15', text: 'text-orange-400', border: 'border-orange-500/30' },
  Terror: { bg: 'bg-violet-500/15', text: 'text-violet-400', border: 'border-violet-500/30' },
  Comedia: { bg: 'bg-yellow-500/15', text: 'text-yellow-400', border: 'border-yellow-500/30' },
}

export function MovieCard({ movie, onLike }: MovieCardProps) {
  const [liking, setLiking] = useState(false)
  const [hasLiked, setHasLiked] = useState(false)

  const handleLike = async () => {
    if (liking) return
    setLiking(true)
    setHasLiked(true)
    await onLike(movie.id)
    setLiking(false)
  }

  const genreStyle = GENRE_COLORS[movie.genre] ?? {
    bg: 'bg-rose-500/15',
    text: 'text-rose-400',
    border: 'border-rose-500/30',
  }

  return (
    <div className="group relative flex flex-col rounded-2xl bg-zinc-900/80 border border-zinc-800/80 hover:border-zinc-700/80 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-rose-950/20 overflow-hidden">
      {/* Poster Container */}
      <div className="relative w-full aspect-[2/3] overflow-hidden bg-zinc-950">
        <img
          src={movie.posterUrl}
          alt={`Poster de ${movie.title}`}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            // Fallback for broken images
            const target = e.target as HTMLImageElement
            target.src = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=80'
          }}
        />

        {/* Gradient overlay for bottom poster blending */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between pointer-events-none">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md border ${genreStyle.bg} ${genreStyle.text} ${genreStyle.border} shadow-sm`}
          >
            {movie.genre}
          </span>
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/60 text-zinc-300 backdrop-blur-md border border-white/10">
            <Calendar className="w-3 h-3 text-zinc-400" />
            {movie.year}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-1 p-3.5 sm:p-4 gap-2 justify-between">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-display font-bold text-base text-zinc-100 group-hover:text-rose-400 transition-colors line-clamp-1 leading-snug">
            {movie.title}
          </h2>

          <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3 font-normal">
            {movie.synopsis}
          </p>
        </div>

        {/* Like action bar */}
        <div className="pt-2 border-t border-zinc-800/60 flex items-center justify-between gap-2">
          <button
            id={`like-btn-${movie.id}`}
            onClick={handleLike}
            disabled={liking}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl font-semibold text-xs transition-all duration-200 active:scale-95 cursor-pointer disabled:cursor-not-allowed ${
              hasLiked
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                : 'bg-zinc-800/80 hover:bg-rose-500/15 text-zinc-300 hover:text-rose-400 border border-zinc-700/50 hover:border-rose-500/30'
            }`}
          >
            {liking ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-rose-400" />
            ) : (
              <Heart
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  hasLiked || movie.likes > 0
                    ? 'fill-rose-500 text-rose-500 scale-110'
                    : 'text-zinc-400 group-hover:text-rose-400'
                }`}
              />
            )}
            <span>
              {movie.likes} {movie.likes === 1 ? 'like' : 'likes'}
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}

