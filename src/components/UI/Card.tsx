import React, { useState } from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  interactive = false,
  onClick
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const baseClasses = "rounded-lg overflow-hidden transition-all duration-300 bg-white dark:bg-gray-800 shadow-md";
  
  const interactiveClasses = interactive
    ? "cursor-pointer transform hover:scale-[1.02] hover:shadow-lg"
    : "";
  
  const shadowClasses = isHovered
    ? "shadow-xl"
    : "shadow-md";

  return (
    <div
      className={`${baseClasses} ${interactiveClasses} ${shadowClasses} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={interactive ? onClick : undefined}
    >
      {children}
    </div>
  );
};

export default Card;