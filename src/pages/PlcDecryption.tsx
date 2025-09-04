import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Key, Shield, Lock, CheckCircle } from 'lucide-react';
import { Translation } from '../types';

interface PlcDecryptionProps {
  t: Translation;
}

export function PlcDecryption({ t }: PlcDecryptionProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <img 
          src="https://ds.static.rtbf.be/article/image/1920x1080/4/3/2/dd57b9b156f89c895cf8972edc9ca269-1615814295.jpg"
          alt="PLC Decryption"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>
        
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <Link 
            to="/"
            className="inline-flex items-center text-white mb-8 hover:text-orange-primary transition-colors duration-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            {t.nav.home}
          </Link>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            {t.carousel.slide1.title}
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl">
            {t.carousel.slide1.description}
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.carousel.slide1.features.map((feature, index) => {
              const Icon = {
                Key,
                Shield,
                Lock,
                CheckCircle
              }[feature.icon as keyof typeof icons];

              return (
                <div 
                  key={index}
                  className="group relative bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-primary/5 to-orange-light/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Icon className="w-12 h-12 text-orange-primary dark:text-orange-light mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{feature.label}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{feature.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detailed Content */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Why Choose Our PLC Decryption Service?
              </h2>
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-300">
                  Our team of experts specializes in Siemens PLC systems and provides comprehensive security solutions tailored to your needs.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-orange-primary dark:text-orange-light mt-1 mr-3" />
                    <span className="text-gray-600 dark:text-gray-300">
                      Expert team with years of experience in industrial automation
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-orange-primary dark:text-orange-light mt-1 mr-3" />
                    <span className="text-gray-600 dark:text-gray-300">
                      State-of-the-art decryption tools and techniques
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-orange-primary dark:text-orange-light mt-1 mr-3" />
                    <span className="text-gray-600 dark:text-gray-300">
                      Comprehensive security assessment and recommendations
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
                alt="Industrial Control System"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}