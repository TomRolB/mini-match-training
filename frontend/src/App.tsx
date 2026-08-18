import { useMovies } from './hooks/useMovies';
import { MovieCard } from './components/MovieCard';
import { Loader } from './components/Loader';
import { ErrorMessage } from './components/ErrorMessage';

function App() {
  const { movies, loading, error, likeMovie, retry } = useMovies();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-5">
          <h1 className="text-2xl font-bold text-gray-900">
            🎬 Mini-Match
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Descubrí películas y dales like a tus favoritas
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {loading && <Loader />}
        {error && <ErrorMessage message={error} onRetry={retry} />}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} onLike={likeMovie} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
