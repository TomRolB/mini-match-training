import type { Movie } from '../types/movie';

interface MovieCardProps {
  movie: Movie;
  onLike: (id: number) => void;
}

export function MovieCard({ movie, onLike }: MovieCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col transition-transform hover:scale-[1.02] hover:shadow-lg">
      <img
        src={movie.posterUrl}
        alt={`Poster de ${movie.title}`}
        className="w-full h-80 object-cover"
      />
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h2 className="text-lg font-bold text-gray-900 leading-tight">
            {movie.title}
          </h2>
          <span className="text-sm text-gray-500 shrink-0">{movie.year}</span>
        </div>
        <span className="inline-block bg-purple-100 text-purple-700 text-xs font-medium px-2.5 py-1 rounded-full w-fit mb-3">
          {movie.genre}
        </span>
        <p className="text-sm text-gray-600 leading-relaxed flex-1">
          {movie.synopsis}
        </p>
        <button
          onClick={() => onLike(movie.id)}
          className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold rounded-xl transition-all active:scale-95 cursor-pointer"
          aria-label={`Like ${movie.title}`}
        >
          <span className="text-lg">❤️</span>
          <span>{movie.likes}</span>
        </button>
      </div>
    </div>
  );
}
