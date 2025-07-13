import React from 'react';
import Layout from '../components/Layout/Layout';
import Section from '../components/UI/Section';
import Button from '../components/UI/Button';
import { Download, Briefcase, GraduationCap, Award } from 'lucide-react';

const Resume: React.FC = () => {
  return (
    <Layout>
      <Section
        title="My Resume"
        subtitle="A summary of my professional experience, education, and skills"
        className="pt-28"
      >
        <div className="mb-8 flex justify-center">
          <Button
            href="/resume.pdf"
            icon={<Download size={16} />}
            className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            Download Resume
          </Button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">John Doe</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mt-2">Senior Software Engineer</p>
            <div className="flex justify-center items-center mt-3 text-gray-600 dark:text-gray-400 text-sm">
              <span className="mr-4">San Francisco, CA</span>
              <span className="mr-4">•</span>
              <span className="mr-4">contact@johndoe.dev</span>
              <span className="mr-4">•</span>
              <span>(555) 123-4567</span>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2 mb-4 flex items-center">
              <Briefcase className="mr-2 text-indigo-600 dark:text-indigo-400" size={20} />
              Professional Experience
            </h3>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-1">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Senior Software Engineer</h4>
                <span className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">2021 - Present</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-2">TechCorp Inc., San Francisco, CA</p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                <li>Lead development of a microservices-based platform serving 100k+ users</li>
                <li>Implemented CI/CD pipelines reducing deployment time by 70%</li>
                <li>Architected and developed a real-time notification system using WebSockets</li>
                <li>Mentored junior developers and conducted code reviews to ensure code quality</li>
                <li>Collaborated with product and design teams to implement new features</li>
              </ul>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">React</span>
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">Node.js</span>
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">AWS</span>
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">Microservices</span>
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">Docker</span>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-start mb-1">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Software Engineer</h4>
                <span className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">2018 - 2021</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-2">StartupXYZ, San Francisco, CA</p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                <li>Developed and maintained a SaaS platform for project management</li>
                <li>Built RESTful APIs and implemented real-time features using WebSockets</li>
                <li>Improved application performance by 40% through code optimization</li>
                <li>Participated in agile development cycles and collaborated with cross-functional teams</li>
                <li>Implemented automated testing, achieving 80% code coverage</li>
              </ul>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">Vue.js</span>
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">Express</span>
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">MongoDB</span>
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">WebSockets</span>
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">Jest</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-start mb-1">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Junior Web Developer</h4>
                <span className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">2016 - 2018</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-2">Web Solutions Inc., San Francisco, CA</p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                <li>Developed responsive websites for various clients using HTML, CSS, and JavaScript</li>
                <li>Maintained and updated existing websites based on client requirements</li>
                <li>Collaborated with designers to implement UI/UX improvements</li>
                <li>Created and integrated content management systems</li>
              </ul>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">HTML</span>
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">CSS</span>
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">JavaScript</span>
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">WordPress</span>
                <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300">PHP</span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2 mb-4 flex items-center">
              <GraduationCap className="mr-2 text-indigo-600 dark:text-indigo-400" size={20} />
              Education
            </h3>

            <div className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Bachelor of Science in Computer Science</h4>
                <span className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">2014 - 2018</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-2">University of Technology, San Francisco, CA</p>
              <p className="text-gray-700 dark:text-gray-300">
                Graduated with honors. Specialized in Software Engineering with a minor in Data Science.
                GPA: 3.8/4.0
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2 mb-4 flex items-center">
              <Award className="mr-2 text-indigo-600 dark:text-indigo-400" size={20} />
              Certifications
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">AWS Certified Solutions Architect</h4>
                <p className="text-gray-600 dark:text-gray-400">Amazon Web Services, 2020</p>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Professional Scrum Master I</h4>
                <p className="text-gray-600 dark:text-gray-400">Scrum.org, 2019</p>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">Google Cloud Certified - Professional Cloud Developer</h4>
                <p className="text-gray-600 dark:text-gray-400">Google Cloud, 2021</p>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">MongoDB Certified Developer</h4>
                <p className="text-gray-600 dark:text-gray-400">MongoDB, 2020</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2 mb-4">
              Skills
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Programming Languages</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                  <li>JavaScript/TypeScript</li>
                  <li>Python</li>
                  <li>Java</li>
                  <li>C#</li>
                  <li>PHP</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Frontend Technologies</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                  <li>React.js</li>
                  <li>Vue.js</li>
                  <li>Angular</li>
                  <li>HTML5/CSS3</li>
                  <li>Tailwind CSS</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Backend Technologies</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                  <li>Node.js</li>
                  <li>Express.js</li>
                  <li>Django</li>
                  <li>ASP.NET Core</li>
                  <li>Laravel</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Databases</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                  <li>MongoDB</li>
                  <li>PostgreSQL</li>
                  <li>MySQL</li>
                  <li>Redis</li>
                  <li>Firebase</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">DevOps & Tools</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                  <li>Git/GitHub</li>
                  <li>Docker</li>
                  <li>Kubernetes</li>
                  <li>Jenkins</li>
                  <li>AWS/Google Cloud/Azure</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Other Skills</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                  <li>Agile/Scrum</li>
                  <li>RESTful APIs</li>
                  <li>GraphQL</li>
                  <li>Test-Driven Development</li>
                  <li>CI/CD</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </Layout>
  );
};

export default Resume;