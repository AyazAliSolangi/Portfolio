import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Typewriter from 'typewriter-effect';
import { Code, Database, Brain, Lock, Mail, Globe } from 'lucide-react';

// Skill interface definition
interface Skill {
  name: string;
  level: number; // Proficiency level 1-5
  category: string;
}

// Suggested clean category structure for your skills including AI Developer

// Category tabs
const categories = [
  'All',
  'Frontend Development',
  'Backend Development',
  'Programming Languages',
  'Database & Tools',
  'Cybersecurity',
  'AI Development'
];

// All skills with AI Developer skills
const skillsData: Skill[] = [
  // Frontend Development
  { name: 'HTML', level: 4, category: 'Frontend Development' },
  { name: 'CSS', level: 4, category: 'Frontend Development' },
  { name: 'JavaScript', level: 4, category: 'Frontend Development' },
  { name: 'Angular', level: 3, category: 'Frontend Development' },

  // Backend Development
  { name: 'Spring Boot', level: 4, category: 'Backend Development' },
  { name: 'Hibernate', level: 4, category: 'Backend Development' },
  { name: 'JSP', level: 4, category: 'Backend Development' },
  { name: 'REST APIs', level: 3, category: 'Backend Development' },
  { name: 'Microservices', level: 4, category: 'Backend Development' },
  { name: 'API Gateways', level: 4, category: 'Backend Development' },

  // Programming Languages
  { name: 'Java', level: 5, category: 'Programming Languages' },
  { name: 'Python', level: 3, category: 'Programming Languages' },
  { name: 'C++', level: 3, category: 'Programming Languages' },

  // Database & Tools
  { name: 'MySQL', level: 3, category: 'Database & Tools' },
  { name: 'JDBC', level: 4, category: 'Database & Tools' },
  { name: 'MVC', level: 4, category: 'Database & Tools' },
  { name: 'SQL', level: 3, category: 'Database & Tools' },
  { name: 'Git', level: 3, category: 'Database & Tools' },

  // Cybersecurity
  { name: 'Cybersecurity Basics', level: 3, category: 'Cybersecurity' },
  { name: 'Network Security', level: 2, category: 'Cybersecurity' },

  // AI Development
  { name: 'Machine Learning', level: 4, category: 'AI Development' },
  { name: 'Deep Learning', level: 4, category: 'AI Development' },
  { name: 'Natural Language Processing (NLP)', level: 3, category: 'AI Development' },
  { name: 'Data Mining', level: 4, category: 'AI Development' },
  { name: 'TensorFlow', level: 3, category: 'AI Development' },
  { name: 'PyTorch', level: 3, category: 'AI Development' }
];


// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const skillVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

// Removed unused cardHoverVariants to resolve the compile error

// Icon by category
const getIcon = (category: string) => {
  const common = 'w-6 h-6 text-purple-500';
  switch (category) {
    case 'Frontend Developer':
      return <Globe className={common} aria-label="Globe icon" />;
    case 'Backend Developer':
      return <Database className={common} aria-label="Database icon" />;
    case 'Programming':
      return <Code className={common} aria-label="Code icon" />;
    case 'Cybersecurity':
      return <Lock className={common} aria-label="Lock icon" />;
    default:
      return <Code className={common} aria-label="Code icon" />;
  }
};

const Skills: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const filteredSkills =
    filter === 'All' ? skillsData : skillsData.filter(skill => skill.category === filter);

  return (
    <div className="bg-gradient-to-br from-gray-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 text-gray-900 dark:text-gray-100 overflow-hidden relative font-sans">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-400/10 dark:bg-purple-600/20 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-pink-400/10 dark:bg-pink-600/20 rounded-full filter blur-3xl"></div>
      </div>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center p-4 pt-20 relative">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-6xl w-full z-10 text-center"
        >
          <motion.div variants={itemVariants} className="mb-4">
            <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-medium">
              My Expertise
            </div>
          </motion.div>
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-400 text-transparent bg-clip-text"
          >
            Technical Skills
          </motion.h1>
          <motion.div
            variants={itemVariants}
            className="text-xl md:text-3xl text-gray-700 dark:text-gray-300 mb-6 h-12"
          >
            <Typewriter
              options={{
                strings: [
                  'Frontend Development',
                  'Backend Development',
                  'Programming Proficiency',
                  'Cybersecurity Knowledge',
                ],
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
              }}
            />
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8"
          >
            A versatile skillset in <span className="font-semibold text-purple-600 dark:text-purple-400">full-stack development and programming</span>, honed through years of education, projects, and real-world applications.
          </motion.p>
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
            >
              Get in Touch
              <Mail className="ml-2 h-5 w-5" aria-label="Mail icon" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full hover:from-pink-600 hover:to-purple-600 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
            >
              View Projects
              <Code className="ml-2 h-5 w-5" aria-label="Code icon" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-4 bg-gradient-to-b from-white to-purple-50/50 dark:from-gray-900 dark:to-purple-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium mb-4">
              SKILLSET
            </div>
            <h2 className="text-4xl font-bold mb-4">Explore My Skills</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              A comprehensive toolkit for solving complex challenges in full-stack development, and beyond.
            </p>
          </motion.div>

          {/* Category Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center flex-wrap gap-3 mb-12"
          >
            {categories.map(cat => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors glass ${
                  filter === cat
                    ? 'bg-purple-600 text-white'
                    : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-900/50'
                } border border-purple-100 dark:border-purple-900/30`}
                aria-label={`Filter by ${cat}`}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={skillVariants}
                initial="hidden"
                whileInView="visible"
                whileHover={{ scale: 1.05 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.6 }}
                className="glass p-6 rounded-xl bg-white/90 dark:bg-gray-800/90 shadow-md hover:shadow-lg hover:bg-purple-50 dark:hover:bg-purple-900/50 flex flex-col items-center border border-purple-100 dark:border-purple-900/30"
              >
                <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                  {getIcon(skill.category)}
                </motion.div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 text-center mt-3 mb-2">
                  {skill.name}
                </h3>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map(level => (
                    <div
                      key={level}
                      className={`w-2 h-2 rounded-full ${
                        level <= skill.level ? 'bg-purple-500 dark:bg-purple-400' : 'bg-gray-200 dark:bg-gray-700'
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 px-4 bg-purple-600 text-white text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">Ready to Leverage My Skills?</h2>
          <p className="text-lg mb-8 max-w-3xl mx-auto">
            Let's collaborate to turn your ideas into reality with my expertise in full-stack development.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-6 py-3 bg-white text-purple-600 rounded-full hover:bg-gray-100 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
          >
            Contact Me Now
            <Mail className="ml-2 h-5 w-5" aria-label="Mail icon" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Skills;

// Export just names (used in other components)
export const skills = skillsData.map(skill => skill.name);
