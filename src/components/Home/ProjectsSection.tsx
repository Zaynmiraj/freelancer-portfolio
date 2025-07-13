import React, { useState } from 'react';
import Section from '../UI/Section';
import ProjectCard from '../UI/ProjectCard';
import Button from '../UI/Button';
import { Project } from '../../types';
import { ArrowRight } from 'lucide-react';

// Sample project data
const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce platform with user authentication, product catalog, cart functionality, and payment integration.",
    image: "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    demoUrl: "https://example.com",
    codeUrl: "https://github.com",
    category: "web"
  },
  {
    id: "2",
    title: "Task Management App",
    description: "A responsive task management application with drag-and-drop interface, team collaboration features, and real-time updates.",
    image: "https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    technologies: ["React", "Firebase", "Material UI", "Redux"],
    demoUrl: "https://example.com",
    codeUrl: "https://github.com",
    category: "web"
  },
  {
    id: "3",
    title: "Fitness Tracker Mobile App",
    description: "A cross-platform mobile application for tracking workouts, nutrition, and progress with data visualization.",
    image: "https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    technologies: ["React Native", "TypeScript", "Firebase"],
    demoUrl: "https://example.com",
    codeUrl: "https://github.com",
    category: "mobile"
  },
];

const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filterCategories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Apps' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'open-source', label: 'Open Source' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <Section
      id="projects"
      title="Featured Projects"
      subtitle="A selection of my recent work and personal projects"
      dark
    >
      <div className="flex justify-center mb-8">
        <div className="inline-flex p-1 bg-gray-800 rounded-lg">
          {filterCategories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${
                activeFilter === category.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-300 hover:text-white hover:bg-gray-700'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map(project => (
          <div 
            key={project.id} 
            className="opacity-0 animate-fadeInUp"
            style={{
              animationDelay: `${parseInt(project.id) * 0.1}s`,
              animationFillMode: 'forwards'
            }}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Button 
          to="/portfolio" 
          variant="outline" 
          icon={<ArrowRight size={16} />} 
          iconPosition="right"
          className="border-white text-white hover:bg-white/10"
        >
          View All Projects
        </Button>
      </div>
    </Section>
  );
};

export default ProjectsSection;