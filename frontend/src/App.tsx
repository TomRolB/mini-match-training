import { useState } from 'react'
import { Film, AlertCircle, LayoutGrid, Flame, RefreshCw } from 'lucide-react'
import { useMovies } from './useMovies'
import { MovieCard } from './MovieCard'
import { SwipeView } from './SwipeView'

function App() {
  const { movies, loading, error, likeMovie, refetch } = useMovies()
  const [viewMode, setViewMode] = useState<'grid' | 'swipe'>('grid')

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Header */}
      <header className="sticky top-0 z-10 bg-gray-950/90 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Film className="w-6 h-6 text-rose-500" />
            <h1 className="text-xl font-bold tracking-tight">Mini<span className="text-rose-500">Match</span></h1>
          </div>

          {!loading && !error && (
            <div className="flex items-center gap-3">
              {/* View Toggle */}
              <div className="flex bg-gray-900 p-1 rounded-xl border border-gray-800">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    viewMode === 'grid'
                      ? 'bg-rose-500 text-white shadow-sm'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Catálogo</span>
                </button>
                <button
                  onClick={() => setViewMode('swipe')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    viewMode === 'swipe'
                      ? 'bg-rose-500 text-white shadow-sm'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>Match</span>
                </button>
              </div>

              <span className="text-gray-400 text-xs hidden sm:inline">
                {movies.length} películas
              </span>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <div className="w-12 h-12 border-4 border-gray-700 border-t-rose-500 rounded-full animate-spin" />
            <p className="text-gray-400 text-sm font-medium">Cargando películas...</p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gray-900 border border-gray-800 flex items-center justify-center text-rose-500">
              <AlertCircle className="w-8 h-8 stroke-[1.5]" />
            </div>
            <p className="text-gray-300 max-w-sm text-sm">{error}</p>
            <button
              onClick={() => refetch()}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-200 text-xs font-medium hover:bg-gray-800 active:scale-95 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Intentar de nuevo</span>
            </button>
          </div>
        )}

        {/* Películas: Vista Grid o Swipe */}
        {!loading && !error && (
          <>
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {movies.map(movie => (
                  <MovieCard key={movie.id} movie={movie} onLike={likeMovie} />
                ))}
              </div>
            ) : (
              <SwipeView movies={movies} onLike={likeMovie} />
            )}
          </>
        )}

      </main>
    </div>
  )
}

export default App
