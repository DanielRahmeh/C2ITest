import React from 'react';
import { ChevronRight } from 'lucide-react';

interface CarouselButtonProps {
  text: string;
}

export function CarouselButton({ text }: CarouselButtonProps) {
  return (
    <button className="mt-8 px-8 py-4 bg-gradient-to-r from-orange-primary to-orange-light hover:to-orange-primary text-white rounded-xl transition-all duration-300 inline-flex items-center space-x-2 transform hover:translate-x-2 shadow-lg hover:shadow-orange-primary/20">
      <span className="text-lg">{text}</span>
      <ChevronRight className="w-6 h-6" />
    </button>
  );
}