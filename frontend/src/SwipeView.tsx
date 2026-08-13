import { useState, useRef, useEffect } from 'react'
import { Heart, X, RotateCcw, Sparkles } from 'lucide-react'
import type { Movie } from './useMovies'

interface SwipeViewProps {
  movies: Movie[]
  onLike: (id: number) => Promise<void>
}

export function SwipeView({ movies, onLike }: SwipeViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [exitDirection, setExitDirection] = useState<'left' | 'right' | null>(null)
  
  const dragStartRef = useRef({ x: 0, y: 0 })

  const currentMovie = movies[currentIndex]
  const nextMovie = movies[currentIndex + 1]

  const handleTouchStart = (clientX: number, clientY: number) => {
    if (exitDirection) return
    setIsDragging(true)
    dragStartRef.current = { x: clientX, y: clientY }
  }

  const handleTouchMove = (clientX: number, clientY: number) => {
    if (!isDragging) return
    const dx = clientX - dragStartRef.current.x
    const dy = clientY - dragStartRef.current.y
    setDragOffset({ x: dx, y: dy })
  }

  const handleTouchEnd = () => {
    if (!isDragging) return
    setIsDragging(false)

    const threshold = 100
    if (dragOffset.x > threshold) {
      triggerSwipe('right')
    } else if (dragOffset.x < -threshold) {
      triggerSwipe('left')
    } else {
      setDragOffset({ x: 0, y: 0 })
    }
  }

  const triggerSwipe = (dir: 'left' | 'right') => {
    setExitDirection(dir)
    if (dir === 'right' && currentMovie) {
      onLike(currentMovie.id)
    }

    setTimeout(() => {
      setExitDirection(null)
      setDragOffset({ x: 0, y: 0 })
      setCurrentIndex(prev => prev + 1)
    }, 250)
  }

  // Handle global mouse up to catch dragging outside the card
  useEffect(() => {
    const handleMouseUp = () => {
      if (isDragging) handleTouchEnd()
    }
    window.addEventListener('mouseup', handleMouseUp)
    return () => window.removeEventListener('mouseup', handleMouseUp)
  }, [isDragging, dragOffset])

  if (!currentMovie || currentIndex >= movies.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-center max-w-md mx-auto px-4">
        <div className="w-16 h-16 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-500">
          <Sparkles className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold">¡Viste todas las películas!</h2>
        <p className="text-gray-400 text-sm">
          No hay más películas disponibles por el momento en la lista.
        </p>
        <button
          onClick={() => setCurrentIndex(0)}
          className="mt-2 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 text-white font-medium hover:bg-rose-500 active:scale-95 transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Volver a empezar</span>
        </button>
      </div>
    )
  }

  const rotation = (dragOffset.x / 15)
  const isLiking = dragOffset.x > 30 || exitDirection === 'right'
  const isPassing = dragOffset.x < -30 || exitDirection === 'left'

  let transformStyle = ''
  if (exitDirection === 'right') {
    transformStyle = 'translateX(150%) rotate(25deg)'
  } else if (exitDirection === 'left') {
    transformStyle = 'translateX(-150%) rotate(-25deg)'
  } else if (isDragging) {
    transformStyle = `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${rotation}deg)`
  }

  return (
    <div className="flex flex-col items-center max-w-sm mx-auto px-4">
      {/* Card Stack Container */}
      <div className="relative w-full aspect-[2/3] max-h-[520px]">
        {/* Next Card Background Preview */}
        {nextMovie && (
          <div className="absolute inset-0 rounded-3xl bg-gray-900 border border-gray-800 overflow-hidden shadow-lg scale-[0.94] translate-y-3 opacity-60 pointer-events-none transition-all">
            <img
              src={nextMovie.posterUrl}
              alt={nextMovie.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Current Active Card */}
        <div
          onMouseDown={e => handleTouchStart(e.clientX, e.clientY)}
          onMouseMove={e => handleTouchMove(e.clientX, e.clientY)}
          onTouchStart={e => handleTouchStart(e.touches[0].clientX, e.touches[0].clientY)}
          onTouchMove={e => handleTouchMove(e.touches[0].clientX, e.touches[0].clientY)}
          onTouchEnd={handleTouchEnd}
          style={{
            transform: transformStyle,
            transition: isDragging ? 'none' : 'transform 0.25s ease-out',
          }}
          className="absolute inset-0 rounded-3xl bg-gray-900 border border-gray-800 overflow-hidden shadow-2xl cursor-grab active:cursor-grabbing select-none flex flex-col"
        >
          {/* Movie Poster */}
          <div className="relative flex-1 bg-gray-950 overflow-hidden">
            <img
              src={currentMovie.posterUrl}
              alt={currentMovie.title}
              className="w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent" />

            {/* Genre Badge */}
            <span className="absolute top-4 left-4 bg-black/60 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
              {currentMovie.genre}
            </span>

            {/* Visual Feedback Badges during Swipe */}
            {isLiking && (
              <div className="absolute top-8 left-8 border-4 border-emerald-500 text-emerald-500 font-extrabold text-2xl px-4 py-1.5 rounded-xl uppercase tracking-wider transform -rotate-12 backdrop-blur-sm bg-black/30">
                LIKE
              </div>
            )}
            {isPassing && (
              <div className="absolute top-8 right-8 border-4 border-rose-500 text-rose-500 font-extrabold text-2xl px-4 py-1.5 rounded-xl uppercase tracking-wider transform rotate-12 backdrop-blur-sm bg-black/30">
                NOPE
              </div>
            )}

            {/* Title & Year overlay */}
            <div className="absolute bottom-3 left-4 right-4">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-2xl font-bold text-white leading-tight drop-shadow-md">{currentMovie.title}</h2>
                <span className="text-gray-300 font-medium text-sm drop-shadow">{currentMovie.year}</span>
              </div>
            </div>
          </div>

          {/* Card Info */}
          <div className="p-4 bg-gray-900 border-t border-gray-800/80 flex flex-col gap-2">
            <p className="text-gray-300 text-xs leading-relaxed line-clamp-3">
              {currentMovie.synopsis}
            </p>
            <div className="flex items-center justify-between pt-1">
              <span className="text-xs text-rose-400 font-medium flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 fill-rose-400" />
                {currentMovie.likes} {currentMovie.likes === 1 ? 'like' : 'likes'}
              </span>
              <span className="text-[11px] text-gray-500">
                {currentIndex + 1} de {movies.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Swipe Action Buttons */}
      <div className="flex items-center justify-center gap-6 mt-6">
        <button
          onClick={() => triggerSwipe('left')}
          className="w-14 h-14 rounded-full bg-gray-900 border border-gray-800 text-gray-400 hover:text-rose-400 hover:border-rose-500/50 hover:bg-rose-500/10 flex items-center justify-center transition-all shadow-lg active:scale-90"
          title="Descartar (Swipe Izquierda)"
        >
          <X className="w-6 h-6 stroke-[2.5]" />
        </button>

        <button
          onClick={() => triggerSwipe('right')}
          className="w-16 h-16 rounded-full bg-rose-600 text-white flex items-center justify-center transition-all shadow-xl hover:bg-rose-500 active:scale-90 shadow-rose-600/30"
          title="Me gusta (Swipe Derecha)"
        >
          <Heart className="w-8 h-8 fill-white stroke-none" />
        </button>
      </div>
    </div>
  )
}
