import React, { useEffect, useState } from 'react';
import { Translation } from '../../types';
import { DesktopNav } from './DesktopNav';
import { MobileNav } from './MobileNav';
import { Link, useLocation } from 'react-router-dom';

interface HeaderProps {
  t: Translation;
  language: 'en' | 'fr';
  darkMode: boolean;
  mobileMenuOpen: boolean;
  setLanguage: (lang: 'en' | 'fr') => void;
  setDarkMode: (dark: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
}

export function Header({
  t,
  language,
  darkMode,
  mobileMenuOpen,
  setLanguage,
  setDarkMode,
  setMobileMenuOpen,
}: HeaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    // Only apply scroll-based visibility on homepage
    if (!isHomePage) {
      setIsVisible(true);
      return;
    }

    let lastScrollY = window.scrollY;
    let mouseYPosition = 0;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const welcomeSection = document.querySelector('section');
      
      if (welcomeSection) {
        const rect = welcomeSection.getBoundingClientRect();
        const isInWelcomeSection = rect.bottom > 0;
        const isMouseAtTop = mouseYPosition <= 10;
        setIsVisible(isInWelcomeSection || isHovered || currentScrollY < lastScrollY || isMouseAtTop);
      }
      
      lastScrollY = currentScrollY;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseYPosition = e.clientY;
      if (mouseYPosition <= 10) {
        setIsVisible(true);
      } else if (!isHovered) {
        handleScroll();
      }
    };

    handleScroll(); // Initial check
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isHovered, isHomePage]);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/5 via-orange-light/5 to-orange-primary/5 backdrop-blur-md transition-all duration-700" />
      <div className="absolute inset-0 bg-white/70 dark:bg-gray-900/70 transition-all duration-700" />
      
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/0 via-orange-primary/5 to-orange-primary/0 animate-[pulse_6s_ease-in-out_infinite]" />
      
      {/* Top gradient line */}
      <div className="absolute top-0 inset-x-0 h-[1px]">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-primary/30 to-transparent transition-all duration-700" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-primary/20 to-transparent blur-sm transition-all duration-700" />
      </div>

      {/* Bottom gradient line with animation */}
      <div className="absolute bottom-0 inset-x-0">
        <div className="absolute inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-orange-primary/30 to-transparent transition-all duration-700" />
        <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-orange-primary/20 to-transparent blur-sm transition-all duration-700" />
        <div className="absolute inset-x-0 h-[1px]">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-primary to-transparent animate-[shimmer_4s_linear_infinite]" />
        </div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 h-full py-4 relative group">
            {/* Logo hover effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/20 to-orange-light/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            
            <Link to="/">
              <img 
                src={darkMode ? "https://i.ibb.co/d0FzsSwR/Group-3-2.png" : "https://i.ibb.co/rG17HFbw/Group-3-3.png"}
                alt="CReA2I Logo" 
                className="h-full w-auto object-contain transition-all duration-700 group-hover:scale-105 relative z-10"
              />
            </Link>
          </div>

          {/* Navigation */}
          <DesktopNav
            t={t}
            language={language}
            darkMode={darkMode}
            setLanguage={setLanguage}
            setDarkMode={setDarkMode}
          />

          <MobileNav
            t={t}
            language={language}
            darkMode={darkMode}
            mobileMenuOpen={mobileMenuOpen}
            setLanguage={setLanguage}
            setDarkMode={setDarkMode}
            setMobileMenuOpen={setMobileMenuOpen}
          />
        </div>
      </div>
    </nav>
  );
}