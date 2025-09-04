import React from 'react';

interface CarouselDescriptionProps {
  description: string;
}

export function CarouselDescription({ description }: CarouselDescriptionProps) {
  return (
    <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-4xl">
      {description}
    </p>
  );
}