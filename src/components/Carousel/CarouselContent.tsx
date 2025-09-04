import React, { useState, useEffect, useRef } from 'react';
import { CircleDot } from 'lucide-react';
import { Translation, Feature } from '../../types';
import { CarouselTitle } from './CarouselTitle';
import { CarouselDescription } from './CarouselDescription';
import { CarouselFeatureList } from './CarouselFeatureList';
import { CarouselImage } from './CarouselImage';

interface CarouselContentProps {
  slide: {
    title: string;
    description: string;
    image: string;
    features: Feature[];
  };
  t: Translation;
  isActive: boolean;
  direction: 'left' | 'right';
  currentSlide: number;
  totalSlides: number;
  onSlideChange: (index: number) => void;
  duration: number;
  dimensions: {
    height: number;
    width: number;
    imageHeight: number;
    titleSize: string;
    descriptionSize: string;
    featureColumns: number;
    spacing: number;
    contentHeight: number;
  };
}

export function CarouselContent({ 
  slide, 
  t, 
  isActive, 
  direction,
  currentSlide,
  totalSlides,
  onSlideChange,
  duration,
  dimensions
}: CarouselContentProps) {
  const [hoveredFeatureIndex, setHoveredFeatureIndex] = useState<number | null>(null);
  const [isLearnMoreHovered, setIsLearnMoreHovered] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  const getSlideTransform = () => {
    if (isActive) return 'translate-x-0 opacity-100';
    return direction === 'right' ? 'translate-x-full opacity-0' : '-translate-x-full opacity-0';
  };

  useEffect(() => {
    if (isActive && progressRef.current) {
      progressRef.current.style.transition = 'none';
      progressRef.current.style.width = '0%';
      progressRef.current.offsetHeight;
      progressRef.current.style.transition = `width ${duration}ms linear`;
      progressRef.current.style.width = '100%';
    }
  }, [isActive, duration]);

  return (
    <div 
      className={`absolute top-0 left-0 w-full transition-all duration-700 transform ${getSlideTransform()}`}
      style={{ height: `${dimensions.height}px` }}
    >
      <div className="h-full w-full flex flex-col justify-between py-4 md:py-6 lg:py-8">
        <div className="max-w-7xl mx-auto w-full px-4 md:px-8 lg:px-12 flex flex-col h-full">
          {/* Content Box with Gradient Background */}
          <div className="relative p-6 md:p-8 lg:p-10 rounded-2xl backdrop-blur-lg overflow-hidden">
            {/* Background layers */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-primary/5 via-orange-light/5 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-primary/10 via-transparent to-orange-light/10" />
            
            {/* Border gradient */}
            <div className="absolute inset-0 rounded-2xl border border-white/20 dark:border-gray-700/20" />
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-primary/30 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-primary/30 to-transparent" />

            {/* Content */}
            <div className="relative flex-1 flex flex-col" style={{ gap: `${dimensions.spacing * 0.25}rem` }}>
              <div className={`transform transition-all duration-1000 delay-100 ${
                isActive ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'
              }`}>
                <CarouselTitle 
                  title={slide.title}
                />
              </div>
              
              <div className={`transform transition-all duration-1000 delay-300 ${
                isActive ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'
              }`}>
                <CarouselDescription 
                  description={slide.description}
                />
              </div>

              <div className={`transform transition-all duration-1000 delay-500 ${
                isActive ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'
              }`}>
                <CarouselFeatureList 
                  features={slide.features} 
                  onHoverFeature={setHoveredFeatureIndex}
                  learnMoreText={t.carousel.learnMore}
                  onLearnMoreHover={setIsLearnMoreHovered}
                />
              </div>

              <div className="flex-grow flex flex-col justify-center my-4">
                <div className={`w-full transform transition-all duration-1000 delay-700 ${
                  isActive 
                    ? 'translate-y-0 opacity-100 rotate-0' 
                    : direction === 'right'
                      ? 'translate-y-32 opacity-0 rotate-12'
                      : 'translate-y-32 opacity-0 -rotate-12'
                }`}>
                  <CarouselImage 
                    image={slide.image} 
                    title={slide.title}
                    hoveredFeatureIndex={hoveredFeatureIndex}
                    features={slide.features}
                    learnMoreText={t.carousel.learnMore}
                    isLearnMoreHovered={isLearnMoreHovered}
                    imageHeight={dimensions.imageHeight}
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Progress and Navigation */}
          <div className="mt-6">
            <div className={`w-full flex flex-col items-center space-y-4 transform transition-all duration-1000 delay-900 ${
              isActive ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}>
              <div className="w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
                <div className="relative w-full h-1.5 bg-gradient-to-r from-gray-200/10 via-gray-200/5 to-gray-200/10 dark:from-gray-700/10 dark:via-gray-700/5 dark:to-gray-700/10 rounded-full overflow-hidden backdrop-blur-sm">
                  <div
                    ref={progressRef}
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-orange-primary via-orange-light to-orange-primary rounded-full transition-all duration-300"
                    style={{ width: '0%' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/5 via-orange-light/5 to-orange-primary/5 rounded-full animate-pulse" />
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/20 via-orange-light/20 to-orange-primary/20 rounded-full blur-sm" />
                </div>
              </div>

              <div className="flex items-center justify-center space-x-3 bg-white/5 dark:bg-gray-800/5 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 dark:border-gray-700/10">
                {Array.from({ length: totalSlides }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => onSlideChange(index)}
                    className={`group relative p-1.5 rounded-full transition-all duration-300 ${
                      currentSlide === index 
                        ? 'scale-110' 
                        : 'hover:scale-105'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                    aria-current={currentSlide === index ? 'true' : 'false'}
                  >
                    <div className={`absolute inset-0 rounded-full transition-opacity duration-300 ${
                      currentSlide === index 
                        ? 'bg-orange-primary/20 blur-md opacity-100' 
                        : 'bg-orange-primary/10 blur-sm opacity-0 group-hover:opacity-100'
                    }`} />
                    
                    <div className={`relative w-2 h-2 rounded-full transition-all duration-300 ${
                      currentSlide === index 
                        ? 'bg-gradient-to-r from-orange-primary to-orange-light w-6' 
                        : 'bg-gray-400/30 dark:bg-gray-600/30 group-hover:bg-orange-primary/50'
                    }`}>
                      {currentSlide === index && (
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-primary to-orange-light animate-ping opacity-75" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}