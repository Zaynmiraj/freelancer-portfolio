import React from 'react';
import Layout from '../components/Layout/Layout';
import Section from '../components/UI/Section';
import SkillBar from '../components/UI/SkillBar';
import { Book, Award, Calendar } from 'lucide-react';

const About: React.FC = () => {
  return (
    <Layout>
      <Section
        title="About Me"
        subtitle="Get to know me better - my journey, skills, and values"
        className="pt-28"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">My Journey</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              I'm a passionate software engineer with over 5 years of experience building web and mobile applications. 
              My journey in tech began when I wrote my first line of code in a high school computer science class, and I've been hooked ever since.
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              After earning my Computer Science degree, I joined a startup where I wore many hats and learned to build complete applications from scratch.
              This experience taught me to be resourceful and to appreciate the full software development lifecycle.
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
              Now, I specialize in creating robust, scalable solutions using modern technologies and best practices, with a focus on user experience and clean architecture.
            </p>
          </div>
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/5483077/pexels-photo-5483077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
              alt="Professional portrait" 
              className="rounded-lg shadow-xl w-full h-auto"
            />
            <div className="absolute -bottom-8 -left-8 bg-indigo-600 dark:bg-indigo-500 text-white p-4 rounded-lg shadow-lg">
              <p className="font-bold text-xl">5+ Years</p>
              <p>Professional Experience</p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center text-gray-900 dark:text-white">
            My Skills & Expertise
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Frontend</h4>
              <SkillBar name="JavaScript/TypeScript" percentage={95} />
              <SkillBar name="React.js" percentage={90} />
              <SkillBar name="Vue.js" percentage={85} />
              <SkillBar name="HTML/CSS" percentage={95} />
              <SkillBar name="Responsive Design" percentage={90} />
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Backend</h4>
              <SkillBar name="Node.js" percentage={90} />
              <SkillBar name="Python" percentage={85} />
              <SkillBar name="Express.js" percentage={90} />
              <SkillBar name="RESTful APIs" percentage={95} />
              <SkillBar name="GraphQL" percentage={80} />
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h4 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Tools & Others</h4>
              <SkillBar name="Git & GitHub" percentage={95} />
              <SkillBar name="Docker" percentage={85} />
              <SkillBar name="AWS" percentage={80} />
              <SkillBar name="CI/CD" percentage={85} />
              <SkillBar name="Testing (Jest, Cypress)" percentage={85} />
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center text-gray-900 dark:text-white">
            Education & Certifications
          </h3>
          
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex">
              <div className="mr-4 p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <Book className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Bachelor of Science in Computer Science
                </h4>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  University of Technology, 2014 - 2018
                </p>
                <p className="text-gray-700 dark:text-gray-300 mt-2">
                  Graduated with honors. Specialized in Software Engineering with a minor in Data Science.
                </p>
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex">
              <div className="mr-4 p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                  AWS Certified Solutions Architect
                </h4>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Amazon Web Services, 2020
                </p>
                <p className="text-gray-700 dark:text-gray-300 mt-2">
                  Certified in designing distributed systems on AWS.
                </p>
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex">
              <div className="mr-4 p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Professional Scrum Master I
                </h4>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Scrum.org, 2019
                </p>
                <p className="text-gray-700 dark:text-gray-300 mt-2">
                  Certified in Scrum framework and agile methodologies.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-8 text-center text-gray-900 dark:text-white">
            Work Experience
          </h3>
          
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex">
              <div className="mr-4 p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Senior Software Engineer
                </h4>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  TechCorp Inc., 2021 - Present
                </p>
                <p className="text-gray-700 dark:text-gray-300 mt-2">
                  Lead development of a microservices-based platform serving 100k+ users.
                  Implemented CI/CD pipelines reducing deployment time by 70%.
                  Mentored junior developers and conducted code reviews.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">React</span>
                  <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">Node.js</span>
                  <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">AWS</span>
                  <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">Microservices</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex">
              <div className="mr-4 p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Software Engineer
                </h4>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  StartupXYZ, 2018 - 2021
                </p>
                <p className="text-gray-700 dark:text-gray-300 mt-2">
                  Developed and maintained a SaaS platform for project management.
                  Built RESTful APIs and implemented real-time features using WebSockets.
                  Participated in agile development cycles and collaborated with cross-functional teams.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">Vue.js</span>
                  <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">Express</span>
                  <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">MongoDB</span>
                  <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">WebSockets</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </Layout>
  );
};

export default About;