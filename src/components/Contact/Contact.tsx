import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { Translation } from '../../types';

interface ContactProps {
  t: Translation;
}

export function Contact({ t }: ContactProps) {
  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [isHovered, setIsHovered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formState);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="w-full bg-white dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Title Section */}
        <div className="flex items-center space-x-4 mb-12">
          <Mail className="w-8 h-8 text-orange-primary dark:text-orange-light" />
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t.contact.title}</h2>
          <div className="flex-1 h-[2px] bg-gradient-to-r from-orange-primary/50 to-transparent"></div>
        </div>

        {/* Contact Form */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-orange-primary/5 rounded-full blur-3xl animate-float-slow"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-orange-light/5 rounded-full blur-3xl animate-float-medium"></div>

            {/* Form Container */}
            <div className="relative bg-white/50 dark:bg-gray-800/50 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/20 dark:border-gray-700/20">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* First Name */}
                  <div className="relative group">
                    <input
                      type="text"
                      name="firstName"
                      value={formState.firstName}
                      onChange={handleChange}
                      className="w-full bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-primary/50 dark:focus:ring-orange-light/50 transition-all duration-300"
                      placeholder={t.contact.firstName}
                      required
                    />
                    <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-orange-primary to-orange-light scale-x-0 group-focus-within:scale-x-100 transition-transform duration-300"></div>
                  </div>

                  {/* Last Name */}
                  <div className="relative group">
                    <input
                      type="text"
                      name="lastName"
                      value={formState.lastName}
                      onChange={handleChange}
                      className="w-full bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-primary/50 dark:focus:ring-orange-light/50 transition-all duration-300"
                      placeholder={t.contact.lastName}
                      required
                    />
                    <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-orange-primary to-orange-light scale-x-0 group-focus-within:scale-x-100 transition-transform duration-300"></div>
                  </div>
                </div>

                {/* Email */}
                <div className="relative group">
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-primary/50 dark:focus:ring-orange-light/50 transition-all duration-300"
                    placeholder={t.contact.email}
                    required
                  />
                  <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-orange-primary to-orange-light scale-x-0 group-focus-within:scale-x-100 transition-transform duration-300"></div>
                </div>

                {/* Message */}
                <div className="relative group">
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-primary/50 dark:focus:ring-orange-light/50 transition-all duration-300 resize-none"
                    placeholder={t.contact.message}
                    required
                  ></textarea>
                  <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-orange-primary to-orange-light scale-x-0 group-focus-within:scale-x-100 transition-transform duration-300"></div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="relative group px-8 py-3 bg-gradient-to-r from-orange-primary to-orange-light hover:to-orange-primary text-white rounded-xl transition-all duration-300 transform hover:translate-x-1 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-orange-primary/50 shadow-lg hover:shadow-orange-primary/20"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                  >
                    <div className="flex items-center space-x-2">
                      <span>{t.contact.submit}</span>
                      <Send className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
                    </div>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}