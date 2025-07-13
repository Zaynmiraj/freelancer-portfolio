import React, { useEffect, useRef } from 'react';
import Button from '../UI/Button';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const HeroSection: React.FC = () => {
  const { theme } = useTheme();
  const heroRef = useRef<HTMLDivElement>(null);
  
  // Function to smoothly scroll to the next section
  const scrollToNextSection = () => {
    const nextSection = document.getElementById('about');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollValue = window.scrollY;
        heroRef.current.style.transform = `translateY(${scrollValue * 0.3}px)`;
        heroRef.current.style.opacity = `${1 - scrollValue * 0.002}`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/20 to-purple-900/20 dark:from-indigo-900/40 dark:to-purple-900/40 z-10" />
        <div 
          ref={heroRef}
          className="h-full w-full bg-cover bg-center"
          style={{ 
            backgroundImage: theme === 'light' 
              ? 'url(https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg)'
              : 'url(https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg)',
            transform: 'translateY(0px)',
            transition: 'transform 0.5s ease-out'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <div className="max-w-3xl mx-auto animate-fadeIn">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-md">
            <span className="block transform transition-transform duration-700 translate-y-0 opacity-100">
              John Doe
            </span>
            <span className="block text-indigo-300 dark:text-indigo-400 mt-2 transform transition-transform duration-700 delay-300 translate-y-0 opacity-100">
              Software Engineer
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 transform transition-all duration-700 delay-500 translate-y-0 opacity-100">
            Building elegant solutions to complex problems with clean, maintainable code.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 transform transition-all duration-700 delay-700 translate-y-0 opacity-100">
            <Button 
              to="/portfolio" 
              size="lg" 
              icon={<ArrowRight />} 
              iconPosition="right"
              className="bg-indigo-600 hover:bg-indigo-700 shadow-lg"
            >
              View My Work
            </Button>
            <Button 
              to="/contact" 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white/10 shadow-lg"
            >
              Contact Me
            </Button>
          </div>
        </div>
        
        {/* Scroll Down Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <button 
            onClick={scrollToNextSection} 
            aria-label="Scroll down"
            className="p-2 rounded-full border-2 border-white/50 hover:border-white/80 transition-colors duration-300"
          >
            <ChevronDown size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;