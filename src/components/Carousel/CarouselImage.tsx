import React, { useState } from 'react';
import { MoveRight } from 'lucide-react';
import { Feature } from '../../types';

interface CarouselImageProps {
  image: string;
  title: string;
  hoveredFeatureIndex: number | null;
  features: Feature[];
  learnMoreText: string;
  isLearnMoreHovered: boolean;
  imageHeight: number;
}

export function CarouselImage({ 
  image, 
  title, 
  hoveredFeatureIndex, 
  features, 
  learnMoreText,
  isLearnMoreHovered,
  imageHeight
}: CarouselImageProps) {
  const [isImageHovered, setIsImageHovered] = useState(false);

  return (
    <div 
      className="relative w-full"
      onMouseEnter={() => setIsImageHovered(true)}
      onMouseLeave={() => setIsImageHovered(false)}
    >
      <div className="relative overflow-hidden rounded-xl w-full">
        {/* Base image container with gradient overlays */}
        <div className="relative">
          <img 
            src={image}
            alt={title}
            className={`w-full object-cover transition-transform duration-500 ${
              (isImageHovered || isLearnMoreHovered) ? 'scale-105' : 'scale-100'
            }`}
            style={{ height: `${imageHeight}px` }}
          />
          
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-transparent mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-tr from-orange-primary/30 via-transparent to-orange-light/30" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
        </div>
        
        {/* Content overlays */}
        <div 
          className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent transition-opacity duration-300 ${
            hoveredFeatureIndex !== null || isImageHovered || isLearnMoreHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="absolute inset-0 flex items-center justify-center">
          {hoveredFeatureIndex !== null ? (
            <div className={`p-6 text-white text-center transform transition-all duration-300 ${
              hoveredFeatureIndex !== null ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-4 opacity-0 scale-95'
            }`}>
              <p className="text-lg font-medium mb-2 text-orange-light">{features[hoveredFeatureIndex].label}</p>
              <p className="text-base leading-relaxed max-w-md">
                {features[hoveredFeatureIndex].text}
              </p>
            </div>
          ) : (
            <div 
              className={`flex items-center justify-center space-x-2 transform transition-all duration-300 ${
                (isImageHovered || isLearnMoreHovered) 
                  ? 'translate-y-0 opacity-100 scale-100' 
                  : 'translate-y-4 opacity-0 scale-95'
              }`}
            >
              <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/20">
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-medium text-white">{learnMoreText}</span>
                  <MoveRight className={`w-5 h-5 text-orange-light transition-all duration-300 ${
                    (isImageHovered || isLearnMoreHovered) ? 'translate-x-1' : 'translate-x-0'
                  }`} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom gradient line */}
        <div 
          className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-primary to-orange-light transform origin-left transition-transform duration-500 ${
            (isImageHovered || isLearnMoreHovered) ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
      </div>
    </div>
  );
}