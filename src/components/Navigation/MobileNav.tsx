import React from 'react';
import { Languages, Moon, Sun, Menu, X } from 'lucide-react';
import { Translation } from '../../types';

interface MobileNavProps {
  t: Translation;
  language: 'en' | 'fr';
  darkMode: boolean;
  mobileMenuOpen: boolean;
  setLanguage: (lang: 'en' | 'fr') => void;
  setDarkMode: (dark: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
}

export function MobileNav({
  t,
  language,
  darkMode,
  mobileMenuOpen,
  setLanguage,
  setDarkMode,
  setMobileMenuOpen,
}: MobileNavProps) {
  return (
    <>
      {/* Mobile Controls */}
      <div className="md:hidden flex items-center space-x-2">
        {/* Language Toggle */}
        <button
          onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')}
          className="group relative p-2 rounded-lg hover:bg-orange-primary/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orange-primary/50"
          aria-label="Toggle language"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/20 to-orange-light/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <Languages className="h-5 w-5 text-gray-600 dark:text-gray-300 group-hover:text-orange-primary dark:group-hover:text-orange-light transition-colors duration-300" />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="group relative p-2 rounded-lg hover:bg-orange-primary/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orange-primary/50"
          aria-label="Toggle dark mode"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/20 to-orange-light/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          {darkMode ? (
            <Moon className="h-5 w-5 text-gray-600 dark:text-gray-300 group-hover:text-orange-primary dark:group-hover:text-orange-light transition-colors duration-300" />
          ) : (
            <Sun className="h-5 w-5 text-gray-600 dark:text-gray-300 group-hover:text-orange-primary dark:group-hover:text-orange-light transition-colors duration-300" />
          )}
        </button>

        {/* Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="group relative p-2 rounded-lg hover:bg-orange-primary/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orange-primary/50"
          aria-label="Toggle mobile menu"
          aria-expanded={mobileMenuOpen}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/20 to-orange-light/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          {mobileMenuOpen ? (
            <X className="h-5 w-5 text-gray-600 dark:text-gray-300 group-hover:text-orange-primary dark:group-hover:text-orange-light transition-colors duration-300" />
          ) : (
            <Menu className="h-5 w-5 text-gray-600 dark:text-gray-300 group-hover:text-orange-primary dark:group-hover:text-orange-light transition-colors duration-300" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden fixed inset-x-0 top-20 transform transition-all duration-300 ${
          mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        }`}
      >
        <div className="relative bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-lg dark:shadow-gray-900/30">
          {/* Animated gradient border */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-primary/50 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-primary/50 to-transparent"></div>
          
          <nav className="max-w-7xl mx-auto px-4 py-6 space-y-2" role="menu">
            {Object.entries(t.nav).map(([key, value]) => (
              <a
                key={key}
                href="#"
                className="group relative block px-4 py-3 text-gray-600 dark:text-gray-300 transition-all duration-300"
                role="menuitem"
              >
                {/* Background hover effect */}
                <div className="absolute inset-0 bg-orange-primary/0 group-hover:bg-orange-primary/5 dark:group-hover:bg-orange-primary/10 rounded-lg transition-colors duration-300"></div>
                
                {/* Left border accent */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-0 bg-gradient-to-b from-orange-primary to-orange-light rounded-full group-hover:h-1/2 transition-all duration-300"></div>
                
                {/* Text */}
                <span className="relative font-medium ml-2 transition-transform duration-300 group-hover:translate-x-1 inline-block">
                  {value}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}