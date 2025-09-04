import React from 'react';
import { Header } from '../Navigation/Header';
import { Footer } from '../Footer/Footer';
import { Translation } from '../../types';

interface LayoutProps {
  children: React.ReactNode;
  t: Translation;
  language: 'en' | 'fr';
  darkMode: boolean;
  mobileMenuOpen: boolean;
  setLanguage: (lang: 'en' | 'fr') => void;
  setDarkMode: (dark: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
}

export function Layout({
  children,
  t,
  language,
  darkMode,
  mobileMenuOpen,
  setLanguage,
  setDarkMode,
  setMobileMenuOpen,
}: LayoutProps) {
  return (
    <div className="relative bg-white dark:bg-gray-900 transition-colors duration-200 min-h-screen flex flex-col">
      <Header
        t={t}
        language={language}
        darkMode={darkMode}
        mobileMenuOpen={mobileMenuOpen}
        setLanguage={setLanguage}
        setDarkMode={setDarkMode}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
}