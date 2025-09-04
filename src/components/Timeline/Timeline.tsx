import React, { useState } from 'react';
import { CalendarDays, Building2, Handshake, Globe, Home, Microscope as Microsoft, Warehouse } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Translation } from '../../types';

interface TimelineProps {
  t: Translation;
}

const icons = [
  Building2,
  Handshake,
  Globe,
  Home,
  Handshake,
  Warehouse,
];

export function Timeline({ t }: TimelineProps) {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);
  const [hoveredEvent, setHoveredEvent] = useState<number | null>(null);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    }),
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    tap: {
      scale: 0.95
    }
  };

  const descriptionVariants = {
    hidden: { opacity: 0, y: -20, height: 0 },
    visible: {
      opacity: 1,
      y: 0,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      y: -20,
      height: 0,
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <div className="w-full bg-white dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Title Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center space-x-4 mb-12"
        >
          <div className="relative">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="absolute -inset-2 bg-gradient-to-r from-orange-primary/20 to-orange-light/20 rounded-full blur-lg"
            />
            <CalendarDays className="relative w-8 h-8 text-orange-primary dark:text-orange-light" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.timeline.title}</h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex-1 h-[2px] bg-gradient-to-r from-orange-primary/50 to-transparent origin-left"
          />
        </motion.div>

        {/* Desktop Timeline */}
        <div className="hidden md:block relative">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-gray-200/50 via-gray-200 to-gray-200/50 dark:from-gray-700/50 dark:via-gray-700 dark:to-gray-700/50 transform -translate-y-1/2 origin-left"
          />
          
          <div className="grid grid-cols-6 gap-8">
            {t.timeline.events.map((event, index) => {
              const Icon = icons[index];
              const isEven = index % 2 === 0;
              const isSelected = selectedEvent === index;
              const isHovered = hoveredEvent === index;

              return (
                <motion.div
                  key={index}
                  custom={index}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  whileTap="tap"
                  className={`relative ${isEven ? 'pt-0 pb-24' : 'pt-24 pb-0'}`}
                  onHoverStart={() => setHoveredEvent(index)}
                  onHoverEnd={() => setHoveredEvent(null)}
                >
                  <div 
                    onClick={() => setSelectedEvent(isSelected ? null : index)}
                    className={`relative bg-white dark:bg-gray-800 p-6 rounded-xl cursor-pointer overflow-hidden shadow-lg
                      ${isSelected 
                        ? 'ring-2 ring-orange-primary dark:ring-orange-light shadow-xl shadow-orange-primary/20 dark:shadow-orange-light/20' 
                        : 'hover:shadow-xl hover:shadow-orange-primary/10 dark:hover:shadow-orange-light/10'}
                      transition-all duration-300`}
                  >
                    {/* Background Effects */}
                    <div className={`absolute inset-0 bg-gradient-to-br from-orange-primary/10 to-transparent transition-opacity duration-300 ${
                      isHovered || isSelected ? 'opacity-100' : 'opacity-0'
                    }`} />
                    <div className={`absolute inset-0 bg-gradient-to-tr from-orange-light/10 to-transparent transition-opacity duration-300 ${
                      isHovered || isSelected ? 'opacity-100' : 'opacity-0'
                    }`} />
                    
                    {/* Border Gradients */}
                    <div className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-orange-primary via-orange-light to-orange-primary transition-opacity duration-300 ${
                      isHovered || isSelected ? 'opacity-100' : 'opacity-0'
                    }`} />
                    <div className={`absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-orange-primary via-orange-light to-orange-primary transition-opacity duration-300 ${
                      isHovered || isSelected ? 'opacity-100' : 'opacity-0'
                    }`} />
                    
                    {/* Content */}
                    <div className="relative">
                      <motion.div
                        animate={{
                          scale: isHovered ? 1.1 : 1,
                          y: isHovered ? -2 : 0
                        }}
                        transition={{ duration: 0.3 }}
                        className="flex justify-center mb-4"
                      >
                        <Icon className={`w-8 h-8 ${
                          isSelected || isHovered
                            ? 'text-orange-primary dark:text-orange-light'
                            : 'text-orange-primary/60 dark:text-orange-light/60'
                        } transition-colors duration-300`} />
                      </motion.div>
                      
                      <motion.div
                        animate={{
                          y: isHovered ? -1 : 0
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <h3 className={`text-2xl font-bold text-center mb-2 ${
                          isSelected || isHovered
                            ? 'text-orange-primary dark:text-orange-light'
                            : 'text-orange-primary/80 dark:text-orange-light/80'
                        } transition-colors duration-300`}>
                          {event.year}
                        </h3>
                        <p className={`text-center text-sm ${
                          isSelected || isHovered
                            ? 'text-gray-800 dark:text-gray-100'
                            : 'text-gray-600 dark:text-gray-300'
                        } transition-colors duration-300`}>
                          {event.title}
                        </p>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden space-y-6">
          {t.timeline.events.map((event, index) => {
            const Icon = icons[index];
            const isSelected = selectedEvent === index;

            return (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                className="relative"
              >
                {/* Vertical Line */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="absolute left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-orange-primary to-orange-light origin-top"
                />

                <div className="pl-12">
                  {/* Card */}
                  <motion.div 
                    onClick={() => setSelectedEvent(isSelected ? null : index)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`relative bg-white dark:bg-gray-800 p-4 rounded-xl cursor-pointer shadow-lg
                      ${isSelected 
                        ? 'ring-2 ring-orange-primary dark:ring-orange-light shadow-xl shadow-orange-primary/20 dark:shadow-orange-light/20' 
                        : 'hover:shadow-xl hover:shadow-orange-primary/10 dark:hover:shadow-orange-light/10'}
                      transition-all duration-300`}
                  >
                    <div className="flex items-center space-x-4">
                      <Icon className={`w-6 h-6 ${
                        isSelected ? 'text-orange-primary dark:text-orange-light' : 'text-orange-primary/60 dark:text-orange-light/60'
                      } transition-colors duration-300`} />
                      <div>
                        <h3 className={`text-lg font-bold ${
                          isSelected ? 'text-orange-primary dark:text-orange-light' : 'text-orange-primary/80 dark:text-orange-light/80'
                        } transition-colors duration-300`}>
                          {event.year}
                        </h3>
                        <p className={`text-sm ${
                          isSelected ? 'text-gray-800 dark:text-gray-100' : 'text-gray-600 dark:text-gray-300'
                        } transition-colors duration-300`}>
                          {event.title}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Description */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        variants={descriptionVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="mt-4 pl-10"
                      >
                        <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm p-4 rounded-xl border border-orange-primary/20 dark:border-orange-light/20">
                          <p className="text-gray-700 dark:text-gray-300 text-sm">
                            {event.description}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Desktop Description Panel */}
        <AnimatePresence mode="wait">
          {selectedEvent !== null && (
            <motion.div
              key={`description-${selectedEvent}`}
              variants={descriptionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="hidden md:block mt-12"
            >
              <div className="relative bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-orange-primary/20 dark:border-orange-light/20">
                {/* Background Effects */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-primary/10 to-transparent rounded-xl" />
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-light/10 to-transparent rounded-xl" />
                
                {/* Content */}
                <div className="relative">
                  <h3 className="text-2xl font-bold text-orange-primary dark:text-orange-light mb-4">
                    {t.timeline.events[selectedEvent].year}: {t.timeline.events[selectedEvent].title}
                  </h3>
                  <p className="text-gray-800 dark:text-gray-100 leading-relaxed">
                    {t.timeline.events[selectedEvent].description}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}