import React from 'react';
import Card from './Card';

/**
 * @typedef {Object} TestimonialCardProps
 * @property {string} name - Name of the person giving the testimonial.
 * @property {string} text - The testimonial text.
 * @property {string} rating - Star rating (e.g., '⭐⭐⭐⭐⭐').
 */

/**
 * Testimonial card component.
 * @param {TestimonialCardProps} props
 */
const TestimonialCard = ({ name, text, rating }) => {
  return (
    <Card className="text-center flex flex-col items-center justify-between h-full">
      <p className="text-lg font-serif italic text-text mb-4">"{text}"</p>
      <div className="mt-auto">
        <p className="text-primary font-bold text-xl mb-1">{rating}</p>
        <p className="text-text-light text-sm">- {name}</p>
      </div>
    </Card>
  );
};

export default TestimonialCard;