import React from 'react';

interface CarouselTitleProps {
  title: string;
}

export function CarouselTitle({ title }: CarouselTitleProps) {
  return (
    <div className="w-full max-w-7xl mx-auto mb-2">
      <div className="flex items-center space-x-6">
        <h2 className="text-3xl lg:text-4xl font-medium text-orange-primary dark:text-orange-light leading-[1.2]">
          {title}
        </h2>
      </div>
      <div className="relative mt-4">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-primary via-orange-light to-transparent opacity-20 blur-sm"></div>
        <div className="h-[2px] w-full bg-gradient-to-r from-orange-primary via-orange-light to-transparent"></div>
      </div>
    </div>
  );
}