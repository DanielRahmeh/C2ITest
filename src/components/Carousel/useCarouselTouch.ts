import { useState, useCallback } from 'react';

interface TouchState {
  startX: number;
  startY: number;
  moveX: number;
  moveY: number;
}

interface UseCarouselTouchProps {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  threshold?: number;
}

export function useCarouselTouch({ 
  onSwipeLeft, 
  onSwipeRight, 
  threshold = 50 
}: UseCarouselTouchProps) {
  const [touch, setTouch] = useState<TouchState | null>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setTouch({
      startX: e.touches[0].clientX,
      startY: e.touches[0].clientY,
      moveX: 0,
      moveY: 0
    });
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!touch) return;

    const moveX = e.touches[0].clientX - touch.startX;
    const moveY = e.touches[0].clientY - touch.startY;

    setTouch(prev => prev ? { ...prev, moveX, moveY } : null);
  }, [touch]);

  const handleTouchEnd = useCallback(() => {
    if (!touch) return;

    const { moveX, moveY } = touch;
    const horizontalMove = Math.abs(moveX);
    const verticalMove = Math.abs(moveY);

    // Only trigger if horizontal swipe is dominant and exceeds threshold
    if (horizontalMove > threshold && horizontalMove > verticalMove) {
      if (moveX > 0) {
        onSwipeRight();
      } else {
        onSwipeLeft();
      }
    }

    setTouch(null);
  }, [touch, threshold, onSwipeLeft, onSwipeRight]);

  return {
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    touchState: touch
  };
}