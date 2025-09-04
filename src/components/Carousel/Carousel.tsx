import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Wrench, MoveRight } from 'lucide-react';
import { Translation } from '../../types';

interface CarouselProps {
  t: Translation;
}

export function Carousel({ t }: CarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right');
  const timerRef = useRef<number>();
  const SLIDE_DURATION = 6000;

  const slides = [
    {
      title: t.carousel.slide1.title,
      description: t.carousel.slide1.description,
      image: t.carousel.slide1.image,
      features: t.carousel.slide1.features,
      path: '/services/plc-decryption'
    },
    {
      title: t.carousel.slide2.title,
      description: t.carousel.slide2.description,
      image: t.carousel.slide2.image,
      features: t.carousel.slide2.features,
      path: '/services/hmi-development'
    },
    {
      title: t.carousel.slide3.title,
      description: t.carousel.slide3.description,
      image: t.carousel.slide3.image,
      features: t.carousel.slide3.features,
      path: '/services/opc-ua'
    },
  ];

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = window.setInterval(() => {
        nextSlide();
      }, SLIDE_DURATION);
    }
    return () => clearInterval(timerRef.current);
  }, [currentSlide, isPaused]);

  const nextSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setSlideDirection('right');
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setTimeout(() => setIsTransitioning(false), 1200);
    }
  };

  const prevSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setSlideDirection('left');
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      setTimeout(() => setIsTransitioning(false), 1200);
    }
  };

  const goToSlide = (index: number) => {
    if (!isTransitioning && index !== currentSlide) {
      setIsTransitioning(true);
      setSlideDirection(index > currentSlide ? 'right' : 'left');
      setCurrentSlide(index);
      setTimeout(() => setIsTransitioning(false), 1200);
    }
  };

  return (
    <div className="w-full h-full">
      {/* Title Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex items-center space-x-4">
          <Wrench className="w-8 h-8 text-orange-primary dark:text-orange-light" />
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.carousel.title}</h2>
          <div className="flex-1 h-[2px] bg-gradient-to-r from-orange-primary/50 to-transparent"></div>
        </div>
      </div>

      {/* Carousel Container */}
      <div 
        className="relative bg-white/50 dark:bg-gray-800/50 backdrop-blur-md"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-primary/5 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-orange-primary/10 via-transparent to-orange-light/10"></div>

        {/* Main Content Area */}
        <div className="flex flex-col">
          {/* Slides Container */}
          <div className="relative h-[calc(100vh-12rem)] md:h-[calc(100vh-16rem)] overflow-hidden">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-[1200ms] ease-in-out ${
                  index === currentSlide 
                    ? 'opacity-100 translate-x-0 scale-100' 
                    : slideDirection === 'right'
                      ? index === (currentSlide + 1) % slides.length
                        ? 'opacity-0 translate-x-full scale-95'
                        : 'opacity-0 -translate-x-full scale-95'
                      : index === (currentSlide - 1 + slides.length) % slides.length
                        ? 'opacity-0 -translate-x-full scale-95'
                        : 'opacity-0 translate-x-full scale-95'
                }`}
                aria-hidden={index !== currentSlide}
              >
                {/* Image Background with Parallax Effect */}
                <div className="absolute inset-0 overflow-hidden">
                  <div 
                    className={`w-[120%] h-[120%] -ml-[10%] -mt-[10%] transition-transform duration-[2000ms] ease-out ${
                      index === currentSlide ? 'scale-100' : 'scale-110'
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover transform transition-transform duration-[30000ms] ease-linear scale-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="max-w-3xl">
                    <h3 
                      className={`text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 transform transition-all duration-700 delay-100 ${
                        index === currentSlide ? 'translate-x-0 opacity-100' : slideDirection === 'right' ? 'translate-x-32 opacity-0' : '-translate-x-32 opacity-0'
                      }`}
                    >
                      {slide.title}
                    </h3>
                    <p 
                      className={`text-gray-200 text-sm sm:text-base lg:text-lg mb-8 transform transition-all duration-700 delay-200 ${
                        index === currentSlide ? 'translate-x-0 opacity-100' : slideDirection === 'right' ? 'translate-x-32 opacity-0' : '-translate-x-32 opacity-0'
                      }`}
                    >
                      {slide.description}
                    </p>
                    
                    {/* Features Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
                      {slide.features.map((feature, idx) => (
                        <div
                          key={idx}
                          className={`bg-white/10 backdrop-blur-sm rounded-lg p-3 transition-all duration-300 transform ${
                            index === currentSlide 
                              ? 'translate-y-0 opacity-100' 
                              : 'translate-y-16 opacity-0'
                          }`}
                          style={{ transitionDelay: `${300 + idx * 100}ms` }}
                        >
                          <p className="text-orange-light font-medium mb-1 text-sm sm:text-base">{feature.label}</p>
                          <p className="text-gray-300 text-xs sm:text-sm">{feature.text}</p>
                        </div>
                      ))}
                    </div>

                    {/* Learn More Button */}
                    <Link
                      to={slide.path}
                      className={`inline-flex items-center space-x-2 bg-orange-primary hover:bg-orange-light text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-all duration-300 transform text-sm sm:text-base ${
                        index === currentSlide 
                          ? 'translate-y-0 opacity-100' 
                          : 'translate-y-16 opacity-0'
                      }`}
                      style={{ transitionDelay: '700ms' }}
                    >
                      <span>{t.carousel.learnMore}</span>
                      <MoveRight className="w-4 h-4 sm:w-5 sm:h-5 animate-bounce-x" />
                    </Link>
                  </div>
                </div>

                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-1 sm:p-2 rounded-full bg-white/10 backdrop-blur-md hover:bg-orange-primary text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orange-primary/50 transform hover:scale-110"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-1 sm:p-2 rounded-full bg-white/10 backdrop-blur-md hover:bg-orange-primary text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orange-primary/50 transform hover:scale-110"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
                </button>
              </div>
            ))}
          </div>

          {/* Controls Section - Below Slides */}
          <div className="py-4">
            {/* Progress Bar */}
            <div className="w-full h-1 bg-white/10">
              <div
                className="h-full bg-orange-primary transition-all duration-300 ease-linear"
                style={{
                  width: `${((currentSlide + 1) / slides.length) * 100}%`,
                }}
              />
            </div>

            {/* Slide Indicators */}
            <div className="flex justify-center items-center space-x-2 mt-4">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'w-8 bg-orange-primary'
                      : 'bg-white/20'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={index === currentSlide}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}