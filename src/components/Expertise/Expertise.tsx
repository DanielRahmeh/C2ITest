import React, { useState } from 'react';
import { Server, Cog, Laptop, Wrench, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Translation } from '../../types';

interface ExpertiseProps {
  t: Translation;
}

const iconMap = {
  Server,
  Cog,
  Laptop,
};

const expertisePaths = {
  'Industrial IT': '/expertise/industrial-it',
  'IT Industriel': '/expertise/industrial-it',
  'Automation': '/expertise/automation',
  'Automatisation': '/expertise/automation',
  'Simulation': '/expertise/simulation'
};

export function Expertise({ t }: ExpertiseProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="w-full bg-white dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex items-center space-x-4 mb-12">
          <Wrench className="w-8 h-8 text-orange-primary dark:text-orange-light" />
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.expertise.title}</h2>
          <div className="flex-1 h-[2px] bg-gradient-to-r from-orange-primary/50 to-transparent"></div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.expertise.cards.map((card, index) => {
            const IconComponent = iconMap[card.icon as keyof typeof iconMap];
            const isHovered = hoveredCard === index;
            const path = expertisePaths[card.title];

            return (
              <Link
                key={index}
                to={path}
                className="block"
              >
                <motion.div
                  className="relative h-[420px] cursor-pointer overflow-hidden rounded-2xl shadow-xl group"
                  onHoverStart={() => setHoveredCard(index)}
                  onHoverEnd={() => setHoveredCard(null)}
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Background image */}
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 h-full w-full object-cover brightness-75 group-hover:brightness-90 transition duration-500"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

                  {/* Content Container */}
                  <div className="absolute inset-0 flex flex-col justify-between p-6">
                    <div className="flex flex-col items-center justify-center text-center text-white mt-8">
                      <IconComponent className="w-14 h-14 mb-4 transition-transform duration-500 group-hover:-translate-y-2" />
                      <h3 className="text-2xl font-bold">{card.title}</h3>
                      <div className="mt-3 h-1 w-20 bg-gradient-to-r from-orange-primary to-orange-light rounded-full transition-all duration-500 group-hover:w-32"></div>
                    </div>

                    {/* Hover Details */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
                      transition={{ duration: 0.5 }}
                      className="relative bg-white/40 dark:bg-gray-800/50 backdrop-blur-md rounded-xl p-4 shadow-lg border border-white/20 dark:border-gray-700"
                    >
                      <p className="text-sm text-gray-700 dark:text-gray-200">
                        {card.description}
                      </p>
                      <div className="flex items-center justify-end text-orange-primary dark:text-orange-light mt-3">
                        <span className="text-sm mr-2">Learn more</span>
                        <ArrowRight className="w-4 h-4 animate-bounce-x" />
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}