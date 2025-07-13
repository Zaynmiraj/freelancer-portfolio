import React from 'react';
import { Testimonial } from '../../types';
import Card from './Card';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <Card className="h-full flex flex-col">
      <div className="p-6 flex-grow flex flex-col">
        <div className="mb-4 text-indigo-500 dark:text-indigo-400">
          <Quote size={24} />
        </div>
        
        <p className="italic text-gray-700 dark:text-gray-300 mb-6 flex-grow">
          "{testimonial.text}"
        </p>
        
        <div className="flex items-center mt-auto">
          <img 
            src={testimonial.image} 
            alt={testimonial.name}
            className="w-12 h-12 rounded-full object-cover mr-4"
          />
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white">
              {testimonial.name}
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {testimonial.role}, {testimonial.company}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TestimonialCard;