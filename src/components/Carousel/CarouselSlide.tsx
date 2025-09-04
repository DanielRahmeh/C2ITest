import React, { useState } from 'react';
import { MoveRight } from 'lucide-react';
import { Translation } from '../../types';

interface CarouselSlideProps {
  t: Translation;
  slide: {
    title: string;
    description: string;
    image: string;
    features: string[];
  };
  index: number;
  currentSlide: number;
  slideDirection: 'left' | 'right';
}

export function CarouselSlide({ slide, index, currentSlide, slideDirection, t }: CarouselSlideProps) {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const isCurrent = currentSlide === index;
  const isNext = (currentSlide + 1) % 3 === index;
  const isPrev = (currentSlide - 1 + 3) % 3 === index;

  // Map slide titles to their corresponding icon images
  const slideIcons = {
    "Siemens PLC Decryption": "https://i.ibb.co/qMnVyPHJ/decrypt.png",
    "Décryptage PLC Siemens": "https://i.ibb.co/qMnVyPHJ/decrypt.png",
    "HMI Development": "https://i.ibb.co/PZ6GnrLQ/ihm.png",
    "Développement IHM": "https://i.ibb.co/PZ6GnrLQ/ihm.png",
    "OPC UA Communication": "https://i.ibb.co/gZ301DqR/opcua.png",
    "Communication OPC UA": "https://i.ibb.co/gZ301DqR/opcua.png",
  };

  return (
    <div
      className={`absolute top-0 left-0 w-full h-full transition-all duration-1000 ease-in-out transform ${
        isCurrent 
          ? 'translate-x-0 opacity-100 scale-100 rotate-0' 
          : slideDirection === 'right'
            ? isNext
              ? 'translate-x-full opacity-0 scale-95 rotate-3'
              : '-translate-x-full opacity-0 scale-95 -rotate-3'
            : isPrev
              ? '-translate-x-full opacity-0 scale-95 -rotate-3'
              : 'translate-x-full opacity-0 scale-95 rotate-3'
      }`}
    >
      <div className="h-full w-full flex flex-col">
        <div className="w-full px-8 md:px-16 lg:px-24 pt-4">
          <div className="flex items-center space-x-6 max-w-7xl mx-auto">
            <div className={`relative w-20 h-20 transition-all duration-1000 transform ${
              isCurrent ? 'translate-y-0 opacity-100 rotate-0' : 'translate-y-8 opacity-0 rotate-12'
            }`}>
              <img 
                src={slideIcons[slide.title]}
                alt={`${slide.title} icon`}
                className="w-full h-full object-contain relative z-10"
              />
            </div>
            <div className="relative">
              <h2 
                className={`text-4xl lg:text-5xl xl:text-6xl font-medium text-orange-primary dark:text-orange-light leading-[1.2] transition-all duration-1000 transform ${
                  isCurrent ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
              >
                {slide.title}
              </h2>
              <div className={`absolute -bottom-2 left-0 w-full h-[3px] transition-all duration-1000 transform ${
                isCurrent ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-primary via-orange-light to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/20 via-orange-light/20 to-transparent blur-sm"></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex-1 w-full px-6 md:px-12 lg:px-24 flex items-center mt-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-12 items-center w-full">
            <div className={`text-left space-y-4 lg:col-span-3 relative transition-all duration-1000 transform ${
              isCurrent ? 'translate-x-0 opacity-100' : slideDirection === 'right' ? 'translate-x-12 opacity-0' : '-translate-x-12 opacity-0'
            }`}>
              <div className="absolute -top-20 -left-20 w-40 h-40 bg-orange-primary/5 rounded-full blur-3xl animate-pulse"></div>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {slide.description}
              </p>
              <ul className="space-y-2">
                {slide.features.map((feature, idx) => (
                  <li 
                    key={idx} 
                    className={`group relative flex items-center text-gray-700 dark:text-gray-200 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm py-2.5 px-3 rounded-lg transition-all duration-500 hover:bg-white/80 dark:hover:bg-gray-800/80 hover:shadow-lg hover:shadow-orange-primary/10 cursor-pointer transform ${
                      isCurrent ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                    }`}
                    style={{ transitionDelay: `${idx * 100}ms` }}
                    onMouseEnter={() => setHoveredFeature(idx)}
                    onMouseLeave={() => setHoveredFeature(null)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/0 to-orange-primary/0 group-hover:from-orange-primary/5 group-hover:to-orange-light/5 rounded-lg transition-all duration-300"></div>
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-orange-primary to-orange-light rounded-r group-hover:h-[80%] transition-all duration-300"></div>
                    <span className="relative mr-3 text-orange-primary text-xl opacity-75 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">•</span>
                    <span className="relative text-sm lg:text-base leading-relaxed group-hover:translate-x-1 transition-transform duration-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <button 
                className={`mt-3 px-6 py-2.5 bg-gradient-to-r from-orange-primary to-orange-light hover:to-orange-primary text-white rounded-xl transition-all duration-300 inline-flex items-center space-x-2 transform hover:translate-x-2 shadow-lg hover:shadow-orange-primary/20 ${isHovered ? 'scale-105 shadow-orange-primary/30' : ''}`}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <span className="leading-relaxed">{t.carousel.learnMore}</span>
                <MoveRight className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
              </button>
            </div>
            <div className={`flex justify-center items-center lg:col-span-2 transition-all duration-1000 transform ${
              isCurrent ? 'translate-x-0 opacity-100 rotate-0' : slideDirection === 'right' ? 'translate-x-12 opacity-0 rotate-6' : '-translate-x-12 opacity-0 -rotate-6'
            }`}>
              <div 
                className="relative group perspective-1000 w-full max-w-lg cursor-pointer"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div className={`absolute inset-0 bg-gradient-to-r from-orange-primary/20 to-orange-light/20 rounded-2xl blur-3xl transform -rotate-6 transition-all duration-300 ${isHovered ? 'scale-105 opacity-80' : ''}`}></div>
                <div className="relative">
                  <img 
                    src={slide.image}
                    alt={slide.title}
                    className={`w-full h-[280px] lg:h-[360px] object-cover rounded-2xl relative z-10 transform transition-all duration-300 shadow-2xl ${isHovered ? 'scale-[1.02] shadow-xl shadow-orange-primary/20' : ''}`}
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: `rotateY(${isHovered ? '-8deg' : '-5deg'})`,
                    }}
                  />
                  <div 
                    className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent rounded-2xl z-20 transition-all duration-300 flex items-center justify-center ${
                      hoveredFeature !== null ? 'opacity-100' : isHovered ? 'opacity-90' : 'opacity-0'
                    }`}
                  >
                    {hoveredFeature !== null ? (
                      <div className="p-6 text-white text-center transform transition-all duration-300">
                        <p className="text-lg md:text-xl font-medium mb-2 text-orange-light">
                          Feature Highlight
                        </p>
                        <p className="text-base md:text-lg leading-relaxed max-w-md">
                          {slide.features[hoveredFeature]}
                        </p>
                      </div>
                    ) : isHovered && (
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white text-center transform transition-all duration-300 translate-y-0">
                        <p className="text-xl font-medium flex items-center justify-center space-x-2 text-orange-light">
                          <span>{t.carousel.learnMore}</span>
                          <MoveRight className="w-5 h-5 animate-pulse" />
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}