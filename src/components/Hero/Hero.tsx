import React, { useEffect, useState } from 'react';
import { Translation } from '../../types';
import { ArrowRight } from 'lucide-react';
import ParticlesComponent from './ParticlesComponent';

interface HeroProps {
  t: Translation;
  darkMode: boolean;
  onGetStarted: () => void;
}

export function Hero({ t, darkMode, onGetStarted }: HeroProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact-section');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative h-full flex items-center justify-center overflow-hidden">
      {/* Fond animé en dégradé */}
      <div className="absolute inset-0 animated-gradient"></div>
      
      {/* Particles orange en fond */}
      <ParticlesComponent />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="text-center">
          {/* Logo avec animation */}
          <div 
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-10 opacity-0 scale-95'
            }`}
          >
            <img 
              src={darkMode ? "https://i.ibb.co/d0FzsSwR/Group-3-2.png" : "https://i.ibb.co/rG17HFbw/Group-3-3.png"}
              alt="CReA2I Logo" 
              className="h-32 md:h-40 lg:h-48 mx-auto w-auto object-contain"
            />
          </div>

          {/* Description avec animation */}
          <p 
            className={`mt-8 max-w-md mx-auto text-lg text-gray-600 dark:text-gray-300 sm:text-xl md:mt-10 md:text-2xl md:max-w-3xl leading-relaxed transition-all duration-1000 delay-500 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            {t.hero.description}
          </p>

          {/* Boutons d'appel à l'action */}
          <div 
            className={`mt-10 max-w-md mx-auto sm:flex sm:justify-center md:mt-12 transition-all duration-1000 delay-700 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <div className="rounded-xl shadow-2xl overflow-hidden">
              <button 
                onClick={onGetStarted}
                className="group relative w-full flex items-center justify-center px-8 py-4 text-lg font-medium text-white overflow-hidden transition-transform duration-500 transform hover:scale-105"
              >
                {/* Fond du bouton avec gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-orange-primary to-orange-light transition-all duration-500 group-hover:scale-110"></div>
                
                {/* Effet de réflexion */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -skew-x-45 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </div>

                {/* Contenu du bouton */}
                <div className="relative flex items-center space-x-2">
                  <span className="transform transition-transform duration-500 group-hover:translate-x-[-4px]">
                    {t.hero.getStarted}
                  </span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-2" />
                </div>
              </button>
            </div>

            <div className="mt-4 sm:mt-0 sm:ml-4 rounded-xl shadow-2xl overflow-hidden">
              <button 
                onClick={scrollToContact}
                className="group relative w-full flex items-center justify-center px-8 py-4 text-lg font-medium text-orange-primary dark:text-orange-light overflow-hidden transition-transform duration-500 transform hover:scale-105"
              >
                <div className="absolute inset-0 bg-white dark:bg-gray-800 transition-all duration-500 group-hover:scale-110"></div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/0 via-orange-primary/20 to-orange-primary/0 -skew-x-45 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </div>
                <div className="relative flex items-center space-x-2">
                  <span className="transform transition-transform duration-500 group-hover:translate-x-[-4px]">
                    {t.hero.learnMore}
                  </span>
                  <ArrowRight className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-2" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}