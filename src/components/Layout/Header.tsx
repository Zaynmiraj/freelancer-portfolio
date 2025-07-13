import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white dark:bg-gray-900 shadow-md py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <Link 
            to="/" 
            className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 transition-colors duration-300"
          >
            DevPortfolio
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLinks />
            <button 
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300"
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5 text-gray-800 dark:text-white" />
              ) : (
                <Sun className="h-5 w-5 text-gray-800 dark:text-white" />
              )}
            </button>
          </nav>

          {/* Mobile Navigation Toggle */}
          <div className="flex items-center md:hidden">
            <button 
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 mr-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300"
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5 text-gray-800 dark:text-white" />
              ) : (
                <Sun className="h-5 w-5 text-gray-800 dark:text-white" />
              )}
            </button>
            <button 
              onClick={toggleMenu}
              aria-label="Open menu"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-300"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-gray-800 dark:text-white" />
              ) : (
                <Menu className="h-6 w-6 text-gray-800 dark:text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 shadow-lg absolute w-full">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col space-y-4">
              <NavLinks mobile onLinkClick={() => setIsMenuOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

interface NavLinksProps {
  mobile?: boolean;
  onLinkClick?: () => void;
}

const NavLinks: React.FC<NavLinksProps> = ({ mobile, onLinkClick }) => {
  const baseClasses = "font-medium transition-colors duration-300";
  const desktopClasses = "text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400";
  const mobileClasses = "text-gray-800 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 text-lg py-2";
  
  const linkClass = mobile ? `${baseClasses} ${mobileClasses}` : `${baseClasses} ${desktopClasses}`;

  const handleClick = () => {
    if (onLinkClick) onLinkClick();
  };

  return (
    <>
      <Link to="/" className={linkClass} onClick={handleClick}>Home</Link>
      <Link to="/about" className={linkClass} onClick={handleClick}>About</Link>
      <Link to="/portfolio" className={linkClass} onClick={handleClick}>Portfolio</Link>
      <Link to="/resume" className={linkClass} onClick={handleClick}>Resume</Link>
      <Link to="/blog" className={linkClass} onClick={handleClick}>Blog</Link>
      <Link to="/contact" className={linkClass} onClick={handleClick}>Contact</Link>
    </>
  );
};

export default Header;