import React from 'react';
import { MoveRight } from 'lucide-react';
import { Key, Shield, Lock, CheckCircle, Palette, Activity, Smartphone, Network, Share2, Zap, Notebook as Robot, Server } from 'lucide-react';
import { Feature } from '../../types';

interface CarouselFeatureListProps {
  features: Feature[];
  onHoverFeature: (index: number | null) => void;
  learnMoreText: string;
  onLearnMoreHover: (isHovered: boolean) => void;
}

const iconMap = {
  Key,
  Shield,
  Lock,
  CheckCircle,
  Palette,
  Activity,
  Smartphone,
  Network,
  Share2,
  Zap,
  Robot,
  Server
};

export function CarouselFeatureList({ features, onHoverFeature, learnMoreText, onLearnMoreHover }: CarouselFeatureListProps) {
  return (
    <div className="w-full max-w-7xl mx-auto space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {features.map((feature, idx) => {
          const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
          return (
            <div 
              key={idx} 
              className="group relative bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-lg p-4 flex items-center transform hover:scale-102 hover:bg-orange-primary/10 dark:hover:bg-orange-primary/20 transition-all duration-300 cursor-pointer"
              onMouseEnter={() => onHoverFeature(idx)}
              onMouseLeave={() => onHoverFeature(null)}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/0 to-orange-primary/0 group-hover:from-orange-primary/5 group-hover:to-orange-light/5 rounded-lg transition-all duration-300"></div>
              <div className="absolute left-0 top-0 w-full h-0.5 bg-gradient-to-r from-orange-primary to-orange-light scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-t-lg"></div>
              
              <div className="flex items-center space-x-3">
                {IconComponent && (
                  <div className="flex-shrink-0">
                    <IconComponent className="w-5 h-5 text-orange-primary dark:text-orange-light group-hover:scale-110 transition-transform duration-300" />
                  </div>
                )}
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200 group-hover:translate-x-0.5 transition-transform duration-300">
                  {feature.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <button 
        className="group relative w-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-lg py-3 px-4 flex items-center justify-center transform hover:scale-[1.01] hover:bg-orange-primary/10 dark:hover:bg-orange-primary/20 transition-all duration-300"
        onMouseEnter={() => onLearnMoreHover(true)}
        onMouseLeave={() => onLearnMoreHover(false)}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/0 to-orange-primary/0 group-hover:from-orange-primary/5 group-hover:to-orange-light/5 rounded-lg transition-all duration-300"></div>
        <div className="absolute left-0 top-0 w-full h-0.5 bg-gradient-to-r from-orange-primary to-orange-light scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-t-lg"></div>
        <div className="flex items-center space-x-2">
          <span className="text-base font-medium text-gray-700 dark:text-gray-200 group-hover:translate-x-0.5 transition-transform duration-300">
            {learnMoreText}
          </span>
          <MoveRight className="w-5 h-5 text-orange-primary dark:text-orange-light group-hover:translate-x-1 transition-transform duration-300" />
        </div>
      </button>
    </div>
  );
}