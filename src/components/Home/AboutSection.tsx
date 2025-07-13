import React from 'react';
import Section from '../UI/Section';
import SkillBar from '../UI/SkillBar';
import { Code, Server, Database, PenTool as Tool, Terminal } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <Section
      id="about"
      title="About Me"
      subtitle="Passionate software engineer with expertise in full-stack development and problem-solving"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            Hi, I'm John Doe
          </h3>
          
          <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            I'm a passionate software engineer with over 5 years of experience building web and mobile applications. 
            I specialize in creating robust, scalable solutions using modern technologies and best practices.
          </p>
          
          <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
            My journey in software development began during my computer science studies, where I discovered my passion for creating elegant solutions to complex problems. Since then, I've worked with various technologies and frameworks, constantly expanding my skill set and embracing new challenges.
          </p>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center">
              <Terminal className="text-indigo-600 dark:text-indigo-400 mr-2" size={20} />
              <span className="text-gray-800 dark:text-gray-200">Problem Solver</span>
            </div>
            <div className="flex items-center">
              <Code className="text-indigo-600 dark:text-indigo-400 mr-2" size={20} />
              <span className="text-gray-800 dark:text-gray-200">Clean Coder</span>
            </div>
            <div className="flex items-center">
              <Server className="text-indigo-600 dark:text-indigo-400 mr-2" size={20} />
              <span className="text-gray-800 dark:text-gray-200">Full Stack</span>
            </div>
            <div className="flex items-center">
              <Database className="text-indigo-600 dark:text-indigo-400 mr-2" size={20} />
              <span className="text-gray-800 dark:text-gray-200">Database Design</span>
            </div>
          </div>
        </div>
        
        <div className="order-1 md:order-2">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white flex items-center">
              <Tool className="mr-2 text-indigo-600 dark:text-indigo-400" size={20} />
              Skills & Expertise
            </h3>
            
            <SkillBar name="JavaScript/TypeScript" percentage={95} />
            <SkillBar name="React & React Native" percentage={90} />
            <SkillBar name="Node.js" percentage={85} />
            <SkillBar name="Python" percentage={80} />
            <SkillBar name="AWS/Cloud" percentage={75} />
            <SkillBar name="DevOps/CI/CD" percentage={70} />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default AboutSection;