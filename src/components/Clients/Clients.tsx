import React from 'react';
import { Building2 } from 'lucide-react';
import { Translation } from '../../types';

interface ClientsProps {
  t: Translation;
}

const clients = [
  {
    name: 'Stellantis',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/dd/Stellantis.svg',
    url: 'https://www.stellantis.com/fr'
  },
  {
    name: 'Siemens',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Siemens_AG_logo.svg',
    url: 'https://www.siemens.com/fr/fr.html'
  },
  {
    name: 'Microsoft',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg',
    url: 'https://www.microsoft.com/fr-fr'
  },
  {
    name: 'Opel',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Opel-Logo_2017.svg/1002px-Opel-Logo_2017.svg.png',
    url: 'https://www.opel.fr/'
  },
  {
    name: 'Peugeot',
    logo: 'https://upload.wikimedia.org/wikipedia/fr/9/9d/Peugeot_2021_Logo.svg',
    url: 'https://www.peugeot.fr/'
  },
  {
    name: 'Citroën',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Citroen_2022.svg/923px-Citroen_2022.svg.png',
    url: 'https://www.citroen.fr/'
  },
  {
    name: 'France Travail',
    logo: 'https://upload.wikimedia.org/wikipedia/fr/c/c0/Logo_P%C3%B4le_Emploi_2008.svg',
    url: 'https://www.francetravail.fr/accueil/'
  },
  {
    name: "McDonald's",
    logo: 'https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg',
    url: 'https://www.mcdonalds.fr/'
  },
  {
    name: 'Club Med',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/70/Club_Med_logo.svg',
    url: 'https://www.clubmed.fr/'
  }
];

export function Clients({ t }: ClientsProps) {
  return (
    <div className="w-full bg-white dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Title Section */}
        <div className="flex items-center space-x-4 mb-16">
          <Building2 className="w-8 h-8 text-orange-primary dark:text-orange-light" />
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.clients.title}</h2>
          <div className="flex-1 h-[2px] bg-gradient-to-r from-orange-primary/50 to-transparent"></div>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {clients.map((client, index) => (
            <a
              key={index}
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center aspect-video bg-white dark:bg-gray-800 rounded-2xl p-8 transition-all duration-500 hover:scale-105"
            >
              {/* Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-light/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Animated Border */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-primary/30 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <div className="absolute bottom-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-primary/30 to-transparent transform translate-x-full group-hover:-translate-x-full transition-transform duration-1000"></div>
                <div className="absolute left-0 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-orange-primary/30 to-transparent transform -translate-y-full group-hover:translate-y-full transition-transform duration-1000"></div>
                <div className="absolute right-0 bottom-0 h-full w-[1px] bg-gradient-to-b from-transparent via-orange-primary/30 to-transparent transform translate-y-full group-hover:-translate-y-full transition-transform duration-1000"></div>
              </div>

              {/* Logo Container */}
              <div className="relative w-full h-full flex items-center justify-center p-6">
                <img
                  src={client.logo}
                  alt={client.name}
                  className="w-full h-full object-contain filter dark:brightness-0 dark:invert transition-all duration-500 group-hover:scale-110"
                />
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-primary/0 to-orange-light/0 opacity-0 group-hover:from-orange-primary/5 group-hover:to-orange-light/5 transition-all duration-500"></div>
            </a>
          ))}
        </div>

        {/* Background Decorations */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange-primary/5 rounded-full blur-3xl animate-float-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-orange-light/5 rounded-full blur-3xl animate-float-medium"></div>
        </div>
      </div>
    </div>
  );
}