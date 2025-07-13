import React from 'react';

interface SkillBarProps {
  name: string;
  percentage: number;
  icon?: string;
}

const SkillBar: React.FC<SkillBarProps> = ({ name, percentage, icon }) => {
  return (
    <div className="mb-6">
      <div className="flex items-center mb-2">
        {icon && (
          <img src={icon} alt={name} className="w-6 h-6 mr-2" />
        )}
        <div className="flex justify-between w-full">
          <span className="text-gray-800 dark:text-white font-medium">{name}</span>
          <span className="text-gray-600 dark:text-gray-300">{percentage}%</span>
        </div>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 to-indigo-700 dark:from-indigo-400 dark:to-indigo-600 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default SkillBar;