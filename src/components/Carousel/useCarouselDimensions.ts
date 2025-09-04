import { useState, useEffect } from 'react';

interface CarouselDimensions {
  height: number;
  width: number;
  imageHeight: number;
  titleSize: string;
  descriptionSize: string;
  featureColumns: number;
  spacing: number;
  contentHeight: number;
}

export function useCarouselDimensions(): CarouselDimensions {
  const [dimensions, setDimensions] = useState<CarouselDimensions>({
    height: 0,
    width: 0,
    imageHeight: 0,
    titleSize: 'text-3xl',
    descriptionSize: 'text-base',
    featureColumns: 4,
    spacing: 8,
    contentHeight: 0
  });

  useEffect(() => {
    function calculateDimensions() {
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      
      // Base height calculation (subtract header height)
      const baseHeight = vh - 80; // 80px for header
      const contentHeight = baseHeight - 48; // Subtract padding
      
      // Responsive calculations based on viewport
      let newDimensions: CarouselDimensions = {
        height: baseHeight,
        width: vw,
        imageHeight: Math.min(200, contentHeight * 0.25),
        titleSize: 'text-4xl',
        descriptionSize: 'text-lg',
        featureColumns: 4,
        spacing: 8,
        contentHeight
      };

      // Mobile adjustments (< 640px)
      if (vw < 640) {
        newDimensions = {
          ...newDimensions,
          titleSize: 'text-2xl',
          descriptionSize: 'text-sm',
          featureColumns: 1,
          spacing: 4,
          imageHeight: Math.min(140, contentHeight * 0.2)
        };
      }
      // Tablet adjustments (< 1024px)
      else if (vw < 1024) {
        newDimensions = {
          ...newDimensions,
          titleSize: 'text-3xl',
          descriptionSize: 'text-base',
          featureColumns: 2,
          spacing: 6,
          imageHeight: Math.min(160, contentHeight * 0.22)
        };
      }
      // Larger screens
      else if (vw >= 1024 && vw < 1280) {
        newDimensions = {
          ...newDimensions,
          titleSize: 'text-3xl',
          featureColumns: 4,
          spacing: 6,
          imageHeight: Math.min(180, contentHeight * 0.23)
        };
      }

      // Adjust spacing based on height
      if (contentHeight < 600) {
        newDimensions.spacing = Math.max(3, Math.floor(newDimensions.spacing * 0.75));
        newDimensions.imageHeight = Math.min(newDimensions.imageHeight, contentHeight * 0.2);
      }

      setDimensions(newDimensions);
    }

    calculateDimensions();

    const debouncedResize = debounce(calculateDimensions, 250);
    window.addEventListener('resize', debouncedResize);
    window.addEventListener('orientationchange', calculateDimensions);

    return () => {
      window.removeEventListener('resize', debouncedResize);
      window.removeEventListener('orientationchange', calculateDimensions);
    };
  }, []);

  return dimensions;
}

function debounce(func: Function, wait: number) {
  let timeout: NodeJS.Timeout;
  return function executedFunction(...args: any[]) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}