import React from 'react';
import { Languages, Moon, Sun } from 'lucide-react';
import { Translation } from '../../types';

interface DesktopNavProps {
  t: Translation;
  language: 'en' | 'fr';
  darkMode: boolean;
  setLanguage: (lang: 'en' | 'fr') => void;
  setDarkMode: (dark: boolean) => void;
}

export function DesktopNav({ t, language, darkMode, setLanguage, setDarkMode }: DesktopNavProps) {
  return (
    <div className="hidden md:flex items-center space-x-8">
      {/* Main Navigation */}
      <div className="flex items-center space-x-1">
        {Object.entries(t.nav).map(([key, value]) => (
          <a
            key={key}
            href="#"
            className="group relative px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-orange-primary dark:hover:text-orange-light transition-colors duration-300"
            role="menuitem"
          >
            {/* Background hover effect */}
            <div className="absolute inset-0 bg-orange-primary/0 group-hover:bg-orange-primary/5 dark:group-hover:bg-orange-primary/10 rounded-lg transition-colors duration-300"></div>
            
            {/* Text with hover effect */}
            <span className="relative font-medium transition-transform duration-300 group-hover:translate-y-[-1px] inline-block">
              {value}
            </span>
            
            {/* Animated underline */}
            <div className="absolute bottom-0 left-0 w-full h-[2px] overflow-hidden">
              <div className="w-full h-full bg-gradient-to-r from-orange-primary to-orange-light transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          </a>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center space-x-3 border-l pl-8 border-gray-200/30 dark:border-gray-700/30">
        {/* Language Toggle */}
        <button
          onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')}
          className="group relative p-2 rounded-lg hover:bg-orange-primary/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orange-primary/50"
          aria-label="Toggle language"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/20 to-orange-light/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative flex items-center space-x-2">
            <Languages className="h-5 w-5 text-gray-600 dark:text-gray-300 group-hover:text-orange-primary dark:group-hover:text-orange-light transition-colors duration-300" />
            <span className="text-sm font-medium text-gray-600 dark:text-gray-300 group-hover:text-orange-primary dark:group-hover:text-orange-light transition-colors duration-300">
              {language.toUpperCase()}
            </span>
          </div>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="group relative p-2 rounded-lg hover:bg-orange-primary/10 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orange-primary/50"
          aria-label="Toggle dark mode"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/20 to-orange-light/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="relative transform transition-transform duration-300 group-hover:scale-110">
            {darkMode ? (
              <Moon className="h-5 w-5 text-gray-600 dark:text-gray-300 group-hover:text-orange-primary dark:group-hover:text-orange-light transition-colors duration-300" />
            ) : (
              <Sun className="h-5 w-5 text-gray-600 dark:text-gray-300 group-hover:text-orange-primary dark:group-hover:text-orange-light transition-colors duration-300" />
            )}
          </div>
        </button>
      </div>
    </div>
  );
}