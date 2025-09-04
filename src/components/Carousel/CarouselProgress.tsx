import React, { useEffect, useRef } from 'react';

interface CarouselProgressProps {
  currentSlide: number;
  duration: number;
  onTransitionEnd: () => void;
}

export function CarouselProgress({ currentSlide, duration, onTransitionEnd }: CarouselProgressProps) {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (progressRef.current) {
      progressRef.current.style.transition = 'none';
      progressRef.current.style.width = '0%';
      
      progressRef.current.offsetHeight;
      
      progressRef.current.style.transition = `width ${duration}ms linear`;
      progressRef.current.style.width = '100%';
      
      const timeout = setTimeout(onTransitionEnd, duration);
      return () => clearTimeout(timeout);
    }
  }, [currentSlide, duration, onTransitionEnd]);

  return (
    <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 w-48 h-1 bg-gray-200/20 dark:bg-gray-700/20 rounded-full overflow-hidden backdrop-blur-sm">
      <div
        ref={progressRef}
        className="h-full bg-gradient-to-r from-orange-primary to-orange-light rounded-full"
        style={{ width: '0%' }}
      />
    </div>
  );
}