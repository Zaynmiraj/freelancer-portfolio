import React, { useState, useEffect } from 'react';
import Section from '../UI/Section';
import TestimonialCard from '../UI/TestimonialCard';
import { Testimonial } from '../../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Sample testimonial data
const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Product Manager",
    company: "TechCorp Inc.",
    image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    text: "John is an exceptional developer who consistently delivers high-quality code. His attention to detail and problem-solving skills made him an invaluable asset to our team."
  },
  {
    id: "2",
    name: "Michael Rodriguez",
    role: "CTO",
    company: "StartupXYZ",
    image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    text: "Working with John was a pleasure. He understood our requirements quickly and implemented complex features with ease. His code is clean, well-documented, and highly maintainable."
  },
  {
    id: "3",
    name: "Emily Chen",
    role: "Senior Developer",
    company: "InnovateApps",
    image: "https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    text: "John is not only a skilled developer but also a great team player. He's always willing to help others and share his knowledge. His contributions significantly improved our project's architecture."
  },
];

const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  
  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsSmallScreen(window.innerWidth < 768);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);
  
  // Items to show based on screen size
  const itemsToShow = isSmallScreen ? 1 : 3;
  const totalSlides = Math.ceil(testimonials.length / itemsToShow);
  
  const handlePrev = () => {
    setActiveIndex((prevIndex) => 
      prevIndex === 0 ? totalSlides - 1 : prevIndex - 1
    );
  };
  
  const handleNext = () => {
    setActiveIndex((prevIndex) => 
      prevIndex === totalSlides - 1 ? 0 : prevIndex + 1
    );
  };
  
  // Get visible testimonials
  const visibleTestimonials = () => {
    const start = (activeIndex * itemsToShow) % testimonials.length;
    const items = [];
    
    for (let i = 0; i < itemsToShow; i++) {
      const index = (start + i) % testimonials.length;
      items.push(testimonials[index]);
    }
    
    return items;
  };

  return (
    <Section
      id="testimonials"
      title="What People Say"
      subtitle="Feedback from clients and colleagues I've worked with"
    >
      <div className="relative">
        {/* Carousel Controls */}
        <div className="absolute top-1/2 -left-4 md:-left-12 transform -translate-y-1/2 z-10">
          <button
            onClick={handlePrev}
            className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-md hover:bg-indigo-50 dark:hover:bg-gray-700 transition-colors duration-300"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800 dark:text-white" />
          </button>
        </div>
        
        <div className="absolute top-1/2 -right-4 md:-right-12 transform -translate-y-1/2 z-10">
          <button
            onClick={handleNext}
            className="p-2 rounded-full bg-white dark:bg-gray-800 shadow-md hover:bg-indigo-50 dark:hover:bg-gray-700 transition-colors duration-300"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-gray-800 dark:text-white" />
          </button>
        </div>
        
        {/* Testimonials Grid */}
        <div className="overflow-hidden mx-4 md:mx-0">
          <div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6 transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {visibleTestimonials().map((testimonial) => (
              <div key={testimonial.id} className="h-full">
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
        </div>
        
        {/* Indicators */}
        <div className="flex justify-center mt-8">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`mx-1 w-3 h-3 rounded-full transition-all duration-300 ${
                activeIndex === index 
                  ? 'bg-indigo-600 dark:bg-indigo-500 w-6' 
                  : 'bg-gray-300 dark:bg-gray-600'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default TestimonialsSection;