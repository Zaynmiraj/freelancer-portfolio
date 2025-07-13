import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout/Layout';
import Section from '../components/UI/Section';
import ProjectCard from '../components/UI/ProjectCard';
import { Project } from '../types';

// Extended project data for portfolio page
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
  {
    id: "4",
    title: "Portfolio Website Template",
    description: "A customizable portfolio website template for developers and designers with dark/light mode and responsive design.",
    image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    technologies: ["React", "Tailwind CSS", "Framer Motion"],
    demoUrl: "https://example.com",
    codeUrl: "https://github.com",
    category: "web"
  },
  {
    id: "5",
    title: "Weather Forecast App",
    description: "A weather application providing real-time forecasts, location-based weather data, and interactive maps.",
    image: "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    technologies: ["React", "OpenWeather API", "Chart.js"],
    demoUrl: "https://example.com",
    codeUrl: "https://github.com",
    category: "web"
  },
  {
    id: "6",
    title: "Chat Application",
    description: "Real-time chat application with private messaging, group chats, and file sharing capabilities.",
    image: "https://images.pexels.com/photos/193003/pexels-photo-193003.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    technologies: ["React", "Socket.io", "Express", "MongoDB"],
    demoUrl: "https://example.com",
    codeUrl: "https://github.com",
    category: "web"
  },
  {
    id: "7",
    title: "OpenSource UI Library",
    description: "A collection of reusable UI components following accessibility best practices and modern design principles.",
    image: "https://images.pexels.com/photos/7887800/pexels-photo-7887800.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    technologies: ["React", "TypeScript", "Storybook"],
    codeUrl: "https://github.com",
    category: "open-source"
  },
  {
    id: "8",
    title: "Restaurant Ordering System",
    description: "A mobile app for restaurants enabling digital menu browsing, ordering, and payment processing.",
    image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    technologies: ["React Native", "Redux", "Node.js", "MongoDB"],
    demoUrl: "https://example.com",
    category: "mobile"
  }
];

const Portfolio: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects);
  const [searchTerm, setSearchTerm] = useState('');
  
  const filterCategories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Apps' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'open-source', label: 'Open Source' }
  ];
  
  // Filter projects based on category and search term
  useEffect(() => {
    let result = projects;
    
    // Filter by category
    if (activeFilter !== 'all') {
      result = result.filter(project => project.category === activeFilter);
    }
    
    // Filter by search term
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        project => 
          project.title.toLowerCase().includes(term) || 
          project.description.toLowerCase().includes(term) ||
          project.technologies.some(tech => tech.toLowerCase().includes(term))
      );
    }
    
    setFilteredProjects(result);
  }, [activeFilter, searchTerm]);
  
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <Layout>
      <Section
        title="My Portfolio"
        subtitle="A showcase of my projects and professional work"
        className="pt-28"
      >
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">
            {/* Filter Categories */}
            <div className="inline-flex p-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
              {filterCategories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveFilter(category.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${
                    activeFilter === category.id
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
            
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full md:w-64 px-4 py-2 pl-10 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
              <svg
                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                ></path>
              </svg>
            </div>
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div 
                key={project.id}
                className="opacity-0 animate-fadeInUp"
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animationFillMode: 'forwards'
                }}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-xl font-medium text-gray-700 dark:text-gray-300 mb-2">
              No projects found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </Section>
    </Layout>
  );
};

export default Portfolio;