import { useState, useMemo } from 'react'
import { Film, AlertCircle, LayoutGrid, Flame, RefreshCw, Search, Sparkles, Heart } from 'lucide-react'
import { useMovies } from './useMovies'
import { MovieCard } from './MovieCard'
import { SwipeView } from './SwipeView'

function App() {
  const { movies, loading, error, likeMovie, refetch } = useMovies()
  const [viewMode, setViewMode] = useState<'grid' | 'swipe'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState<string>('Todos')
  const [sortBy, setSortBy] = useState<'likes' | 'year' | 'title'>('likes')

  // Calculate unique genres
  const genres = useMemo(() => {
    const unique = Array.from(new Set(movies.map(m => m.genre))).filter(Boolean)
    return ['Todos', ...unique]
  }, [movies])

  // Total likes counter
  const totalLikes = useMemo(() => {
    return movies.reduce((acc, m) => acc + (m.likes || 0), 0)
  }, [movies])

  // Filtered and sorted movies for grid view
  const filteredMovies = useMemo(() => {
    return movies
      .filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          movie.synopsis.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesGenre = selectedGenre === 'Todos' || movie.genre === selectedGenre
        return matchesSearch && matchesGenre
      })
      .sort((a, b) => {
        if (sortBy === 'likes') return b.likes - a.likes
        if (sortBy === 'year') return b.year - a.year
        return a.title.localeCompare(b.title)
      })
  }, [movies, searchQuery, selectedGenre, sortBy])

  return (
    <div className="min-h-screen w-full bg-[#090a0f] text-slate-100 flex flex-col selection:bg-rose-500/30 selection:text-rose-200">

      {/* Full-width Responsive Header */}
      <header className="sticky top-0 z-40 w-full bg-[#090a0f]/80 backdrop-blur-xl border-b border-zinc-800/80 transition-all">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-600 via-pink-500 to-rose-400 flex items-center justify-center text-white shadow-lg shadow-rose-600/30">
              <Flame className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight">
                Mini<span className="bg-gradient-to-r from-rose-500 to-pink-400 bg-clip-text text-transparent">Match</span>
              </h1>
            </div>
          </div>

          {/* Desktop/Tablet Navigation Controls */}
          {!loading && !error && (
            <div className="flex items-center gap-3 sm:gap-4">
              
              {/* Liked count badge */}
              <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-xs font-semibold text-zinc-300">
                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                <span>{totalLikes} likes totales</span>
              </div>

              {/* View Toggle */}
              <div className="flex bg-zinc-900/90 p-1 rounded-2xl border border-zinc-800 shadow-inner">
                <button
                  id="tab-grid"
                  onClick={() => setViewMode('grid')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-md shadow-rose-600/30'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Catálogo</span>
                </button>
                <button
                  id="tab-swipe"
                  onClick={() => setViewMode('swipe')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    viewMode === 'swipe'
                      ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-md shadow-rose-600/30'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>Match</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 flex flex-col">

        {/* Loading State with Skeletons */}
        {loading && (
          <div className="flex flex-col gap-6 py-4 animate-pulse">
            <div className="h-10 w-48 bg-zinc-900 rounded-xl" />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="aspect-[2/3] bg-zinc-900/80 rounded-2xl border border-zinc-800/60" />
              ))}
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center max-w-md mx-auto">
            <div className="w-16 h-16 rounded-3xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 shadow-xl shadow-rose-950/40">
              <AlertCircle className="w-8 h-8 stroke-[1.5]" />
            </div>
            <h3 className="font-display font-bold text-lg text-zinc-100">Hubo un problema</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">{error}</p>
            <button
              onClick={() => refetch()}
              className="mt-2 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-semibold border border-zinc-700 active:scale-95 transition-all cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Intentar de nuevo</span>
            </button>
          </div>
        )}

        {/* Loaded Content */}
        {!loading && !error && (
          <>
            {viewMode === 'grid' ? (
              <div className="flex flex-col gap-6">
                
                {/* Search, Filter & Sort Toolbar */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-zinc-900/60 border border-zinc-800/80 p-3 sm:p-4 rounded-2xl backdrop-blur-md">
                  
                  {/* Search Bar */}
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Buscar por título o sinopsis..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-zinc-950/80 border border-zinc-800 focus:border-rose-500/60 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition-all"
                    />
                  </div>

                  {/* Genre Pills & Sort */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
                    {/* Sort selector */}
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as 'likes' | 'year' | 'title')}
                      className="bg-zinc-950/80 border border-zinc-800 text-zinc-300 text-xs font-medium rounded-xl px-3 py-2 outline-none focus:border-rose-500/60 cursor-pointer"
                    >
                      <option value="likes">Más likes</option>
                      <option value="year">Año (recientes)</option>
                      <option value="title">Título (A-Z)</option>
                    </select>

                    <span className="text-zinc-600">|</span>

                    {/* Genres */}
                    {genres.map(genre => (
                      <button
                        key={genre}
                        onClick={() => setSelectedGenre(genre)}
                        className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer ${
                          selectedGenre === genre
                            ? 'bg-rose-500 text-white shadow-sm shadow-rose-500/30'
                            : 'bg-zinc-950/80 text-zinc-400 hover:text-zinc-200 border border-zinc-800 hover:border-zinc-700'
                        }`}
                      >
                        {genre}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Counter & Status */}
                <div className="flex items-center justify-between text-xs text-zinc-400 px-1">
                  <span>
                    Mostrando <strong className="text-zinc-200">{filteredMovies.length}</strong> de {movies.length} películas
                  </span>
                  {selectedGenre !== 'Todos' && (
                    <button
                      onClick={() => setSelectedGenre('Todos')}
                      className="text-rose-400 hover:underline cursor-pointer"
                    >
                      Limpiar filtro
                    </button>
                  )}
                </div>

                {/* Movie Grid */}
                {filteredMovies.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
                    {filteredMovies.map(movie => (
                      <MovieCard key={movie.id} movie={movie} onLike={likeMovie} />
                    ))}
                  </div>
                ) : (
                  <div className="py-20 text-center flex flex-col items-center justify-center gap-3">
                    <Sparkles className="w-8 h-8 text-zinc-600" />
                    <p className="text-zinc-400 text-sm">No se encontraron películas con los filtros seleccionados.</p>
                    <button
                      onClick={() => {
                        setSearchQuery('')
                        setSelectedGenre('Todos')
                      }}
                      className="text-xs text-rose-400 font-semibold hover:underline"
                    >
                      Restablecer búsqueda
                    </button>
                  </div>
                )}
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

