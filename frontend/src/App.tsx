import { useState } from 'react';
import { useMovies } from './hooks/useMovies';
import { MovieCard } from './components/MovieCard';
import { SwipeCard } from './components/SwipeCard';
import { Loader } from './components/Loader';
import { ErrorMessage } from './components/ErrorMessage';

type ViewMode = 'swipe' | 'grid';

function App() {
  const { movies, loading, error, likeMovie, retry } = useMovies();
  const [viewMode, setViewMode] = useState<ViewMode>('swipe');
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSwipeRight = (id: number) => {
    likeMovie(id);
    setTimeout(() => setCurrentIndex((prev) => prev + 1), 100);
  };

  const handleSwipeLeft = () => {
    setTimeout(() => setCurrentIndex((prev) => prev + 1), 100);
  };

  const currentMovie = movies[currentIndex];
  const isFinished = currentIndex >= movies.length;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">🎬 Mini-Match</h1>
            <p className="text-sm text-gray-500 mt-1">
              {viewMode === 'swipe'
                ? 'Swipeá a la derecha para like, izquierda para skip'
                : 'Descubrí películas y dales like a tus favoritas'}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('swipe')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                viewMode === 'swipe'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              Swipe
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              Grid
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading && <Loader />}
        {error && <ErrorMessage message={error} onRetry={retry} />}

        {!loading && !error && viewMode === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} onLike={likeMovie} />
            ))}
          </div>
        )}

        {!loading && !error && viewMode === 'swipe' && (
          <div className="flex flex-col items-center">
            {isFinished ? (
              <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4 text-center">
                <div className="text-6xl">🎉</div>
                <h2 className="text-2xl font-bold text-gray-800">
                  ¡Viste todas las películas!
                </h2>
                <p className="text-gray-500">
                  Cambiá a la vista Grid para ver tus likes
                </p>
                <button
                  onClick={() => {
                    setCurrentIndex(0);
                  }}
                  className="mt-2 px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  Volver a empezar
                </button>
              </div>
            ) : (
              <>
                <div className="relative w-full max-w-sm min-h-[600px]">
                  <SwipeCard
                    key={currentMovie.id}
                    movie={currentMovie}
                    onSwipeRight={handleSwipeRight}
                    onSwipeLeft={handleSwipeLeft}
                  />
                </div>
                <div className="flex gap-8 mt-6">
                  <button
                    onClick={handleSwipeLeft}
                    className="w-14 h-14 rounded-full bg-red-100 hover:bg-red-200 flex items-center justify-center text-2xl transition-colors cursor-pointer shadow-md"
                    aria-label="Skip"
                  >
                    👎
                  </button>
                  <button
                    onClick={() => handleSwipeRight(currentMovie.id)}
                    className="w-14 h-14 rounded-full bg-green-100 hover:bg-green-200 flex items-center justify-center text-2xl transition-colors cursor-pointer shadow-md"
                    aria-label="Like"
                  >
                    ❤️
                  </button>
                </div>
                <p className="text-sm text-gray-400 mt-4">
                  {currentIndex + 1} / {movies.length}
                </p>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
