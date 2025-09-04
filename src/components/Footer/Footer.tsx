import React from 'react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export function Footer() {
  const { isDarkMode } = useTheme();

  return (
    <footer className="relative bg-white dark:bg-gray-900 mt-auto">
      {/* Top border gradient */}
      <div className="absolute top-0 left-0 right-0">
        <div className="h-[1px] bg-gradient-to-r from-transparent via-orange-primary/30 to-transparent"></div>
        <div className="h-[1px] bg-gradient-to-r from-transparent via-orange-primary/20 to-transparent blur-sm"></div>
      </div>

      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          {/* Logo */}
          <div className="flex-shrink-0 h-20 py-2 relative group">
            {/* Logo hover effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/20 to-orange-light/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            
            <img 
              src={isDarkMode ? "https://i.ibb.co/d0FzsSwR/Group-3-2.png" : "https://i.ibb.co/rG17HFbw/Group-3-3.png"}
              alt="CReA2I Logo" 
              className="h-full w-auto object-contain transition-all duration-700 group-hover:scale-105 relative z-10"
            />
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6">
            <a
              href="https://github.com/CReA2I"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-2 rounded-lg hover:bg-orange-primary/10 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/20 to-orange-light/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Github className="w-6 h-6 text-gray-600 dark:text-gray-300 group-hover:text-orange-primary dark:group-hover:text-orange-light transition-colors duration-300" />
            </a>
            <a
              href="https://linkedin.com/company/crea2i"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-2 rounded-lg hover:bg-orange-primary/10 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-primary/20 to-orange-light/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Linkedin className="w-6 h-6 text-gray-600 dark:text-gray-300 group-hover:text-orange-primary dark:group-hover:text-orange-light transition-colors duration-300" />
            </a>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-8">
            <a
              href="tel:+33123456789"
              className="group flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-orange-primary dark:hover:text-orange-light transition-colors duration-300"
            >
              <Phone className="w-5 h-5 group-hover:animate-bounce" />
              <span>+33 1 23 45 67 89</span>
            </a>
            <a
              href="mailto:contact@crea2i.com"
              className="group flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-orange-primary dark:hover:text-orange-light transition-colors duration-300"
            >
              <Mail className="w-5 h-5 group-hover:animate-bounce" />
              <span>contact@crea2i.com</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}