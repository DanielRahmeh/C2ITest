import React from 'react';
import { ChevronLeft, ChevronRight, CircleDot } from 'lucide-react';

interface CarouselControlsProps {
  currentSlide: number;
  totalSlides: number;
  onPrevSlide: () => void;
  onNextSlide: () => void;
  onGoToSlide: (index: number) => void;
}

export function CarouselControls({
  currentSlide,
  totalSlides,
  onPrevSlide,
  onNextSlide,
  onGoToSlide,
}: CarouselControlsProps) {
  return (
    <>
      <button
        onClick={onPrevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 backdrop-blur-md hover:bg-orange-primary hover:text-white dark:hover:bg-orange-primary shadow-lg transition-all duration-200 rounded-full border border-white/20 group"
      >
        <ChevronLeft className="w-6 h-6 transform group-hover:scale-110 transition-transform duration-200" />
      </button>
      <button
        onClick={onNextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 bg-white/10 backdrop-blur-md hover:bg-orange-primary hover:text-white dark:hover:bg-orange-primary shadow-lg transition-all duration-200 rounded-full border border-white/20 group"
      >
        <ChevronRight className="w-6 h-6 transform group-hover:scale-110 transition-transform duration-200" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center space-x-2 bg-white/5 dark:bg-gray-800/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 dark:border-gray-700/10">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => onGoToSlide(idx)}
            className={`relative w-3 h-3 rounded-full transition-all duration-300 transform ${
              currentSlide === idx 
                ? 'bg-orange-primary scale-110' 
                : 'bg-gray-400/30 dark:bg-gray-600/30 hover:bg-orange-primary/50'
            }`}
          >
            <div className={`absolute inset-0 rounded-full bg-orange-primary/30 animate-ping ${
              currentSlide === idx ? 'opacity-100' : 'opacity-0'
            }`}></div>
          </button>
        ))}
      </div>
    </>
  );
}