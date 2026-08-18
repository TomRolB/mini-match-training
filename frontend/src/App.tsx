import { useEffect, useState, useRef } from 'react'

const API_URL = import.meta.env.VITE_API_URL

interface Movie {
  id: number
  title: string
  year: number
  genre: string
  synopsis: string
  posterUrl: string
  likes: number
}

function App() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef({ x: 0, y: 0 })
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetchMovies()
  }, [])

  async function fetchMovies() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_URL}/movies`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data: Movie[] = await res.json()
      setMovies(data)
    } catch (err) {
      setError('Lo sentimos, no pudimos cargar las películas. Intente de nuevo más tarde.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  async function handleLike(id: number) {
    try {
      const res = await fetch(`${API_URL}/movies/${id}/like`, { method: 'PATCH' })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const updated: Movie = await res.json()
      setMovies((prev) => prev.map((m) => (m.id === updated.id ? updated : m)))
    } catch (err) {
      console.error('Error al dar like:', err)
    }
  }

  function nextCard(direction: 'left' | 'right') {
    const movie = movies[currentIndex]
    setSwipeDirection(direction)

    if (direction === 'right' && movie) {
      handleLike(movie.id)
    }

    setTimeout(() => {
      setSwipeDirection(null)
      setDragOffset({ x: 0, y: 0 })
      setCurrentIndex((prev) => prev + 1)
    }, 300)
  }

  // --- Drag/Touch handlers ---
  function handlePointerDown(e: React.PointerEvent) {
    setIsDragging(true)
    dragStart.current = { x: e.clientX, y: e.clientY }
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  }

  function handlePointerMove(e: React.PointerEvent) {
    if (!isDragging) return
    const x = e.clientX - dragStart.current.x
    const y = (e.clientY - dragStart.current.y) * 0.3
    setDragOffset({ x, y })
  }

  function handlePointerUp() {
    if (!isDragging) return
    setIsDragging(false)

    const threshold = 120
    if (dragOffset.x > threshold) {
      nextCard('right')
    } else if (dragOffset.x < -threshold) {
      nextCard('left')
    } else {
      setDragOffset({ x: 0, y: 0 })
    }
  }

  // Keyboard support
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (currentIndex >= movies.length) return
      if (e.key === 'ArrowRight') nextCard('right')
      if (e.key === 'ArrowLeft') nextCard('left')
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [currentIndex, movies.length])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="font-mono text-xs uppercase tracking-[3px] text-slate-400">Cargando películas...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen px-6">
        <div className="text-center max-w-md">
          <p className="text-5xl mb-4">😵</p>
          <h2 className="text-2xl font-bold text-white mb-2">Error</h2>
          <p className="text-slate-400 mb-6">{error}</p>
          <button
            onClick={fetchMovies}
            className="bg-cyan-400 text-[#0F172A] font-semibold px-6 py-3 rounded-lg hover:bg-cyan-300 transition-colors cursor-pointer"
          >
            Reintentar
          </button>
        </div>
      </div>
    )
  }

  // All movies swiped
  if (currentIndex >= movies.length) {
    return (
      <div className="flex items-center justify-center min-h-screen px-6">
        <div className="text-center max-w-md">
          <p className="text-5xl mb-4">🎬</p>
          <h2 className="text-2xl font-bold text-white mb-2">¡Eso es todo!</h2>
          <p className="text-slate-400 mb-6">Recorriste todas las películas del catálogo.</p>
          <button
            onClick={() => setCurrentIndex(0)}
            className="bg-cyan-400 text-[#0F172A] font-semibold px-6 py-3 rounded-lg hover:bg-cyan-300 transition-colors cursor-pointer"
          >
            Volver a empezar
          </button>
        </div>
      </div>
    )
  }

  const movie = movies[currentIndex]
  const rotation = dragOffset.x * 0.1
  const opacity = Math.max(0, 1 - Math.abs(dragOffset.x) / 500)

  // Determine swipe indicator
  const showLike = dragOffset.x > 60 || swipeDirection === 'right'
  const showNope = dragOffset.x < -60 || swipeDirection === 'left'

  const cardStyle = swipeDirection
    ? {
        transform: `translateX(${swipeDirection === 'right' ? 1000 : -1000}px) rotate(${swipeDirection === 'right' ? 30 : -30}deg)`,
        opacity: 0,
        transition: 'transform 0.3s ease-out, opacity 0.3s ease-out',
      }
    : {
        transform: `translateX(${dragOffset.x}px) translateY(${dragOffset.y}px) rotate(${rotation}deg)`,
        opacity,
        transition: isDragging ? 'none' : 'transform 0.3s ease-out, opacity 0.3s ease-out',
      }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 select-none">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-none">
          Mini<span className="text-cyan-400">Match</span>
        </h1>
        <p className="text-slate-400 mt-2 text-sm">
          Swipeá a la derecha para dar like, izquierda para pasar
        </p>
      </header>

      {/* Card container */}
      <div className="relative w-full max-w-sm h-[560px]">
        {/* Next card preview (behind) */}
        {currentIndex + 1 < movies.length && (
          <div className="absolute inset-0 bg-[#1E293B] border border-slate-700 rounded-2xl overflow-hidden scale-95 opacity-50">
            <img
              src={movies[currentIndex + 1].posterUrl}
              alt=""
              className="w-full h-72 object-cover"
            />
          </div>
        )}

        {/* Active card */}
        <div
          ref={cardRef}
          style={cardStyle}
          className="absolute inset-0 bg-[#1E293B] border border-slate-700 rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing shadow-2xl"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        >
          {/* Swipe indicators */}
          {showLike && (
            <div className="absolute top-6 left-6 z-10 border-4 border-green-400 text-green-400 font-extrabold text-3xl px-4 py-1 rounded-lg rotate-[-15deg]">
              LIKE
            </div>
          )}
          {showNope && (
            <div className="absolute top-6 right-6 z-10 border-4 border-red-400 text-red-400 font-extrabold text-3xl px-4 py-1 rounded-lg rotate-[15deg]">
              NOPE
            </div>
          )}

          {/* Poster */}
          <img
            src={movie.posterUrl}
            alt={`Poster de ${movie.title}`}
            className="w-full h-72 object-cover pointer-events-none"
            draggable={false}
          />

          {/* Content */}
          <div className="p-5 flex flex-col">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="text-xl font-bold text-white leading-snug">{movie.title}</h3>
              <span className="font-mono text-xs text-slate-500 shrink-0">{movie.year}</span>
            </div>

            <span className="inline-block bg-[#0F172A] border border-slate-700 px-2 py-0.5 rounded text-xs text-violet-400 mb-3 w-fit">
              {movie.genre}
            </span>

            <p className="text-slate-400 text-sm leading-relaxed line-clamp-4">{movie.synopsis}</p>

            {/* Likes counter */}
            <div className="mt-3 flex items-center gap-2">
              <span className="text-sm">❤️</span>
              <span className="font-mono text-sm text-cyan-400">{movie.likes}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-8 mt-8">
        <button
          onClick={() => nextCard('left')}
          className="w-16 h-16 rounded-full border-2 border-red-400 text-red-400 flex items-center justify-center text-2xl hover:bg-red-400/10 transition-colors cursor-pointer"
          aria-label="Pasar"
        >
          ✕
        </button>

        <div className="text-slate-500 font-mono text-xs">
          {currentIndex + 1}/{movies.length}
        </div>

        <button
          onClick={() => nextCard('right')}
          className="w-16 h-16 rounded-full border-2 border-green-400 text-green-400 flex items-center justify-center text-2xl hover:bg-green-400/10 transition-colors cursor-pointer"
          aria-label="Like"
        >
          ♥
        </button>
      </div>

      {/* Keyboard hint */}
      <p className="text-slate-600 text-xs mt-4 font-mono">
        ← → flechas del teclado también funcionan
      </p>
    </div>
  )
}

export default App
