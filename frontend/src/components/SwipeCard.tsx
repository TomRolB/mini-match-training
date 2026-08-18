import { useState, useRef } from 'react';
import type { Movie } from '../types/movie';

interface SwipeCardProps {
  movie: Movie;
  onSwipeRight: (id: number) => void;
  onSwipeLeft: () => void;
}

export function SwipeCard({ movie, onSwipeRight, onSwipeLeft }: SwipeCardProps) {
  const [offset, setOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isExiting, setIsExiting] = useState<'left' | 'right' | null>(null);
  const startX = useRef(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const SWIPE_THRESHOLD = 120;

  const handleStart = (clientX: number) => {
    setIsDragging(true);
    startX.current = clientX;
  };

  const handleMove = (clientX: number) => {
    if (!isDragging) return;
    setOffset(clientX - startX.current);
  };

  const handleEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    if (offset > SWIPE_THRESHOLD) {
      setIsExiting('right');
      setTimeout(() => onSwipeRight(movie.id), 300);
    } else if (offset < -SWIPE_THRESHOLD) {
      setIsExiting('left');
      setTimeout(() => onSwipeLeft(), 300);
    } else {
      setOffset(0);
    }
  };

  const rotation = offset * 0.1;
  const opacity = Math.max(1 - Math.abs(offset) / 400, 0.5);

  const getExitTransform = () => {
    if (isExiting === 'right') return 'translateX(150%) rotate(30deg)';
    if (isExiting === 'left') return 'translateX(-150%) rotate(-30deg)';
    return `translateX(${offset}px) rotate(${rotation}deg)`;
  };

  return (
    <div
      ref={cardRef}
      className="relative w-full max-w-sm mx-auto bg-white rounded-3xl shadow-xl overflow-hidden cursor-grab active:cursor-grabbing select-none"
      style={{
        transform: getExitTransform(),
        opacity: isExiting ? 0 : opacity,
        transition: isDragging ? 'none' : 'transform 0.3s ease, opacity 0.3s ease',
      }}
      onMouseDown={(e) => handleStart(e.clientX)}
      onMouseMove={(e) => handleMove(e.clientX)}
      onMouseUp={handleEnd}
      onMouseLeave={() => isDragging && handleEnd()}
      onTouchStart={(e) => handleStart(e.touches[0].clientX)}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      onTouchEnd={handleEnd}
    >
      {/* Swipe indicators */}
      {offset > 40 && (
        <div className="absolute top-6 left-6 z-20 bg-green-500 text-white font-bold text-xl px-4 py-2 rounded-xl rotate-[-15deg] border-3 border-green-600">
          LIKE ❤️
        </div>
      )}
      {offset < -40 && (
        <div className="absolute top-6 right-6 z-20 bg-red-500 text-white font-bold text-xl px-4 py-2 rounded-xl rotate-[15deg] border-3 border-red-600">
          NOPE 👎
        </div>
      )}

      <img
        src={movie.posterUrl}
        alt={`Poster de ${movie.title}`}
        className="w-full h-96 object-cover pointer-events-none"
        draggable={false}
      />
      <div className="p-6">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h2 className="text-xl font-bold text-gray-900">{movie.title}</h2>
          <span className="text-sm text-gray-500 shrink-0">{movie.year}</span>
        </div>
        <span className="inline-block bg-purple-100 text-purple-700 text-xs font-medium px-2.5 py-1 rounded-full mb-3">
          {movie.genre}
        </span>
        <p className="text-sm text-gray-600 leading-relaxed">{movie.synopsis}</p>
        <div className="flex items-center gap-1 mt-3 text-sm text-gray-400">
          <span>❤️</span>
          <span>{movie.likes} likes</span>
        </div>
      </div>
    </div>
  );
}
