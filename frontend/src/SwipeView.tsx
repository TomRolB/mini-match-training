import { useState, useRef, useEffect } from 'react'
import { Heart, X, RotateCcw, Sparkles, Calendar, Film } from 'lucide-react'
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

    const threshold = 90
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
    }, 280)
  }

  // Global mouseup/touchend cleanup
  useEffect(() => {
    const handleGlobalEnd = () => {
      if (isDragging) handleTouchEnd()
    }
    window.addEventListener('mouseup', handleGlobalEnd)
    window.addEventListener('touchend', handleGlobalEnd)
    return () => {
      window.removeEventListener('mouseup', handleGlobalEnd)
      window.removeEventListener('touchend', handleGlobalEnd)
    }
  }, [isDragging, dragOffset])

  if (!currentMovie || currentIndex >= movies.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center max-w-md mx-auto">
        <div className="relative mb-6">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-rose-600 to-pink-500 flex items-center justify-center text-white shadow-2xl shadow-rose-600/30 animate-pulse">
            <Sparkles className="w-10 h-10" />
          </div>
          <div className="absolute -inset-2 bg-rose-500/20 rounded-3xl blur-xl -z-10" />
        </div>

        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-100 mb-2">
          ¡Terminaste la lista!
        </h2>
        <p className="text-zinc-400 text-sm mb-6 max-w-xs leading-relaxed">
          Ya viste y votaste todas las películas disponibles en el catálogo.
        </p>

        <button
          onClick={() => setCurrentIndex(0)}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 text-white font-semibold text-sm hover:from-rose-500 hover:to-pink-500 active:scale-95 transition-all shadow-xl shadow-rose-600/30 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Volver a empezar</span>
        </button>
      </div>
    )
  }

  // Dynamic visual feedback math
  const rotation = dragOffset.x / 14
  const likeOpacity = Math.min(Math.max((dragOffset.x - 20) / 70, 0), 1)
  const nopeOpacity = Math.min(Math.max((-dragOffset.x - 20) / 70, 0), 1)

  let transformStyle = ''
  if (exitDirection === 'right') {
    transformStyle = 'translateX(160%) rotate(30deg)'
  } else if (exitDirection === 'left') {
    transformStyle = 'translateX(-160%) rotate(-30deg)'
  } else if (isDragging) {
    transformStyle = `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${rotation}deg)`
  }

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto px-4 py-2 select-none overscroll-none">
      {/* Progress pill */}
      <div className="mb-3 px-3 py-1 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-400 text-xs font-medium flex items-center gap-1.5 backdrop-blur-md">
        <Film className="w-3.5 h-3.5 text-rose-500" />
        <span>Película {currentIndex + 1} de {movies.length}</span>
      </div>

      {/* Card Stack Area */}
      <div className="relative w-full h-[62vh] min-h-[440px] max-h-[560px] flex items-center justify-center">
        
        {/* Next Card in Stack (Background Preview) */}
        {nextMovie && (
          <div className="absolute inset-0 rounded-3xl bg-zinc-900 border border-zinc-800 overflow-hidden shadow-xl scale-[0.93] translate-y-3 opacity-50 pointer-events-none transition-all duration-300">
            <img
              src={nextMovie.posterUrl}
              alt={nextMovie.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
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
            transition: isDragging ? 'none' : 'transform 0.28s cubic-bezier(0.2, 0.8, 0.2, 1)',
          }}
          className="absolute inset-0 rounded-3xl bg-zinc-900 border border-zinc-700/80 overflow-hidden shadow-2xl shadow-black/80 cursor-grab active:cursor-grabbing flex flex-col will-change-transform"
        >
          {/* Poster Image with Gradient Overlay */}
          <div className="relative flex-1 bg-zinc-950 overflow-hidden">
            <img
              src={currentMovie.posterUrl}
              alt={currentMovie.title}
              className="w-full h-full object-cover pointer-events-none"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-black/30 pointer-events-none" />

            {/* Floating Top Badges */}
            <div className="absolute top-4 inset-x-4 flex items-center justify-between pointer-events-none">
              <span className="bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full border border-white/15 shadow-sm">
                {currentMovie.genre}
              </span>
              <span className="flex items-center gap-1 bg-black/60 backdrop-blur-md text-zinc-200 text-xs font-semibold px-3 py-1 rounded-full border border-white/15 shadow-sm">
                <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                {currentMovie.year}
              </span>
            </div>

            {/* Gesture feedback stamps */}
            <div
              style={{ opacity: exitDirection === 'right' ? 1 : likeOpacity }}
              className="absolute top-12 left-6 border-4 border-emerald-500 bg-emerald-950/40 text-emerald-400 font-extrabold text-2xl sm:text-3xl px-4 py-1.5 rounded-2xl uppercase tracking-wider -rotate-12 backdrop-blur-md shadow-2xl pointer-events-none transition-opacity duration-100"
            >
              MATCH ❤️
            </div>

            <div
              style={{ opacity: exitDirection === 'left' ? 1 : nopeOpacity }}
              className="absolute top-12 right-6 border-4 border-rose-500 bg-rose-950/40 text-rose-400 font-extrabold text-2xl sm:text-3xl px-4 py-1.5 rounded-2xl uppercase tracking-wider rotate-12 backdrop-blur-md shadow-2xl pointer-events-none transition-opacity duration-100"
            >
              PASO ✖️
            </div>

            {/* Title & Synopsis inside the image overlay */}
            <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-zinc-950 via-zinc-950/95 to-transparent flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white drop-shadow-md leading-tight">
                  {currentMovie.title}
                </h2>
              </div>

              <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed line-clamp-3 font-normal drop-shadow">
                {currentMovie.synopsis}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-xs text-rose-400 font-semibold flex items-center gap-1.5">
                  <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                  {currentMovie.likes} {currentMovie.likes === 1 ? 'like' : 'likes'}
                </span>
                <span className="text-[11px] text-zinc-400">
                  Deslizá a la derecha para dar Like
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Swipe Control Buttons */}
      <div className="flex items-center justify-center gap-8 mt-5">
        {/* Pass Button */}
        <button
          id="btn-swipe-pass"
          onClick={() => triggerSwipe('left')}
          className="group w-14 h-14 rounded-full bg-zinc-900/90 border border-zinc-800 text-zinc-400 hover:text-rose-400 hover:border-rose-500/50 hover:bg-rose-500/10 flex items-center justify-center transition-all duration-200 shadow-lg hover:shadow-rose-950/30 active:scale-90 cursor-pointer"
          title="Descartar (Swipe Izquierda)"
        >
          <X className="w-6 h-6 stroke-[2.5] transition-transform duration-200 group-hover:scale-110" />
        </button>

        {/* Like Button */}
        <button
          id="btn-swipe-like"
          onClick={() => triggerSwipe('right')}
          className="group w-16 h-16 rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 text-white flex items-center justify-center transition-all duration-200 shadow-xl shadow-rose-600/40 hover:from-rose-500 hover:to-pink-400 active:scale-90 cursor-pointer"
          title="Dar Like / Match (Swipe Derecha)"
        >
          <Heart className="w-8 h-8 fill-white stroke-none transition-transform duration-200 group-hover:scale-125" />
        </button>
      </div>
    </div>
  )
}

