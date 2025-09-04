import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Palette, Activity, Smartphone, Network } from 'lucide-react';

export function HmiDevelopment() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <img 
          src="https://a.storyblok.com/f/40131/1200x627/2d343d4f8d/1_hmi_for_all_og.jpg"
          alt="HMI Development"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent"></div>
        
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <Link 
            to="/"
            className="inline-flex items-center text-white mb-8 hover:text-orange-primary transition-colors duration-300"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            HMI Development
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl">
            Create powerful and intuitive human-machine interfaces using WinCC Comfort/Advanced and WinCC Unified platforms.
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Palette, title: "Custom Design", description: "Tailored interface design and development for your specific needs" },
              { icon: Activity, title: "Real-time Monitoring", description: "Advanced monitoring and control systems with instant feedback" },
              { icon: Smartphone, title: "Responsive Solutions", description: "Adaptive HMI solutions that work across different devices" },
              { icon: Network, title: "System Integration", description: "Seamless integration with existing industrial infrastructure" }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group relative bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-primary/5 to-orange-light/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <feature.icon className="w-12 h-12 text-orange-primary dark:text-orange-light mb-4 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Content */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80"
                alt="HMI Interface"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Modern HMI Solutions for Industry 4.0
              </h2>
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-300">
                  Our HMI development services combine cutting-edge technology with user-centered design principles to create intuitive and efficient interfaces.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <Activity className="w-6 h-6 text-orange-primary dark:text-orange-light mt-1 mr-3" />
                    <span className="text-gray-600 dark:text-gray-300">
                      Intuitive user interfaces that reduce operator training time
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Smartphone className="w-6 h-6 text-orange-primary dark:text-orange-light mt-1 mr-3" />
                    <span className="text-gray-600 dark:text-gray-300">
                      Mobile-first design approach for maximum flexibility
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Network className="w-6 h-6 text-orange-primary dark:text-orange-light mt-1 mr-3" />
                    <span className="text-gray-600 dark:text-gray-300">
                      Seamless integration with existing SCADA systems
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}