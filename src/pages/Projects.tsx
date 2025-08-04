import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Typewriter from 'typewriter-effect';
import { Code, Github, BarChart2, Brain, Mail, BookOpen } from 'lucide-react';

// Interface for project data
interface Project {
  title: string;
  description: string;
  category: string;
  link?: string;
  thumbnail: string;
  tags: string[];
  featured?: boolean;
}

// Data for all projects
const projectsData: Project[] = [
  // --- Existing Projects ---
  {
    title: 'Human Activity Detection',
    description:
      'A deep learning model utilizing CNN, LSTM, and VGG16 for accurate activity recognition on the UCF-50 dataset.',
    category: 'Deep Learning', // Changed from Machine Learning to be more specific
    link: 'https://docs.google.com/presentation/d/1M6g874TtX-H3EQLW7Uf7HcEnbSUpitZXTKsLfPC7SzM/edit?usp=sharing',
    thumbnail: 'https://placehold.co/300x200/9333ea/ffffff?text=HAR+Project', // Replaced local image with placeholder
    tags: ['TensorFlow', 'Computer Vision', 'Deep Learning'],
    featured: true,
  },
  {
    title: 'NLP Text Summarization',
    description:
      'A T5-based model optimized with ROUGE scores for efficient and accurate text summarization.',
    category: 'NLP',
    link: 'https://github.com/noorullah-data/nlp-text-summarization',
    thumbnail: 'https://placehold.co/300x200/9333ea/ffffff?text=Text+Summarization',
    tags: ['Hugging Face', 'NLP', 'Python'],
    featured: true,
  },
  {
    title: 'Fraud Detection',
    description:
      'A machine learning model employing anomaly detection to identify fraudulent transactions in real-time.',
    category: 'Machine Learning',
    link: 'https://github.com/noorullah-data/fraud-detection',
    thumbnail: 'https://placehold.co/300x200/9333ea/ffffff?text=Fraud+Detection',
    tags: ['Scikit-Learn', 'Anomaly Detection', 'Finance'],
    featured: true,
  },
  {
    title: 'Medical Image Segmentation',
    description:
      'A U-Net-based deep learning model for precise medical image segmentation and disease detection.',
    category: 'Deep Learning',
    link: 'https://github.com/noorullah-data/medical-image-segmentation',
    thumbnail: 'https://placehold.co/300x200/9333ea/ffffff?text=Image+Segmentation',
    tags: ['PyTorch', 'Medical Imaging', 'Deep Learning'],
    featured: false,
  },
  {
    title: 'House Price Prediction Dashboard',
    description:
      'An interactive Tableau dashboard for real-time real estate price estimation and market analysis.',
    category: 'Data Visualization',
    link: 'https://public.tableau.com/app/profile/noorullah.junejo',
    thumbnail: 'https://placehold.co/300x200/9333ea/ffffff?text=Price+Prediction',
    tags: ['Tableau', 'Data Visualization', 'Real Estate'],
    featured: false,
  },
  {
    title: 'Market Basket Analysis',
    description:
      'Association rule mining to enhance sales forecasting and product recommendation systems.',
    category: 'Data Analytics',
    link: 'https://github.com/noorullah-data/market-basket-analysis',
    thumbnail: 'https://placehold.co/300x200/9333ea/ffffff?text=Market+Basket',
    tags: ['Python', 'Apriori Algorithm', 'Retail'],
    featured: false,
  },
  {
    title: 'Keyword-Based Sales Chatbot',
    description:
      'An AI-powered chatbot designed for real-time customer engagement and sales support.',
    category: 'AI Applications',
    link: 'https://github.com/noorullah-data/sales-chatbot',
    thumbnail: 'https://placehold.co/300x200/9333ea/ffffff?text=Chatbot',
    tags: ['Rasa', 'NLP', 'Customer Service'],
    featured: false,
  },
  // --- Newly Added Projects ---
  {
    title: 'E-Learning Platform',
    description:
      'An advanced E-Learning Platform using Spring Boot with a microservices architecture. It leverages skills like Java, OOP, Spring Boot, Microservices, Spring Security, HTML5, CSS, MySQL, and Hibernate to deliver a robust and scalable solution.',
    category: 'Software Projects',
    link: '#', // Placeholder for link
    thumbnail: 'https://placehold.co/300x200/9333ea/ffffff?text=E-Learning',
    tags: ['Java', 'OOP', 'Spring Boot', 'Microservices', 'Spring Security', 'HTML5', 'CSS', 'MySQL', 'Hibernate'],
    featured: false,
  },
  {
    title: 'Attendance Management System',
    description:
      'This Java-based application, built with Spring Boot, automates employee attendance tracking. It includes features for check-in/check-out, leave management, and holiday lists, providing a scalable and secure solution for organizations.',
    category: 'Software Projects',
    link: '#', // Placeholder for link
    thumbnail: 'https://placehold.co/300x200/9333ea/ffffff?text=Attendance+System',
    tags: ['Java', 'OOP', 'Spring Boot', 'Hibernate', 'MySQL'],
    featured: false,
  },
  {
    title: 'Online College Admission Management System',
    description:
      'Developed using Spring Boot, this system streamlines the college admission process. It allows students to register, select courses, and check their admission status, with features for downloading application forms in PDF format for an efficient user experience.',
    category: 'Software Projects',
    link: '#', // Placeholder for link
    thumbnail: 'https://placehold.co/300x200/9333ea/ffffff?text=Admission+System',
    tags: ['Java', 'OOP', 'Spring Boot', 'HTML5', 'CSS', 'Hibernate', 'MySQL'],
    featured: false,
  },
  {
    title: 'License Plate Identification & Recognition (ANPR)',
    description:
      'Our ANPR system, developed using Python and libraries like OpenCV, effectively detects and recognizes number plates in non-standard environments and adverse weather conditions. It utilizes image preprocessing, edge/contour detection, and OCR, with applications in parking, traffic management, and surveillance.',
    category: 'FYP Projects',
    link: '#', // Placeholder for link
    thumbnail: 'https://placehold.co/300x200/9333ea/ffffff?text=ANPR+System',
    tags: ['Python', 'HTML5', 'CSS', 'OpenCV'],
    featured: true, // This seems like a good candidate for a featured project
  },
];

// List of all project categories, including the new ones
const categories = [
  'All',
  'Software Projects',
  'FYP Projects',
  'Machine Learning',
  'Deep Learning',
  'NLP',
  'Data Analytics',
  'Data Visualization',
  'AI Applications',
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

const cardHoverVariants = {
  rest: { scale: 1, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)' },
  hover: { 
    scale: 1.03, 
    y: -5,
    boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)'
  }
};

const Projects: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects =
    filter === 'All' ? projectsData : projectsData.filter(proj => proj.category === filter);

  const getIcon = (category: string) => {
    switch (category) {
      case 'Software Projects':
        return <Code className="w-6 h-6 text-purple-500" aria-label="Code icon" />;
      case 'FYP Projects':
        return <BookOpen className="w-6 h-6 text-purple-500" aria-label="Book open icon" />;
      case 'Machine Learning':
        return <Brain className="w-6 h-6 text-purple-500" aria-label="Brain icon" />;
      case 'Deep Learning':
        return <Brain className="w-6 h-6 text-purple-500" aria-label="Brain icon" />;
      case 'NLP':
        return <Code className="w-6 h-6 text-purple-500" aria-label="Code icon" />;
      case 'Data Analytics':
        return <BarChart2 className="w-6 h-6 text-purple-500" aria-label="Bar chart icon" />;
      case 'Data Visualization':
        return <BarChart2 className="w-6 h-6 text-purple-500" aria-label="Bar chart icon" />;
      case 'AI Applications':
        return <Brain className="w-6 h-6 text-purple-500" aria-label="Brain icon" />;
      default:
        return <Code className="w-6 h-6 text-purple-500" aria-label="Code icon" />;
    }
  };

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
              Portfolio Showcase
            </div>
          </motion.div>
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-400 text-transparent bg-clip-text"
          >
            My Projects
          </motion.h1>
          <motion.div
            variants={itemVariants}
            className="text-xl md:text-3xl text-gray-700 dark:text-gray-300 mb-6 h-12"
          >
            <Typewriter
              options={{
                strings: [
                  'Innovative AI Solutions',
                  'Data-Driven Insights',
                  'Cutting-Edge Visualizations',
                  'Real-World Impact',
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
            Explore my portfolio of projects that demonstrate expertise in <span className="font-semibold text-purple-600 dark:text-purple-400">Software Projects, FYP Projects, AI, machine learning, and data science</span>. From predictive models to interactive dashboards, each project showcases innovation and impact.
          </motion.p>
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
            >
              Get in Touch
              <Mail className="ml-2 h-5 w-5" aria-label="Mail icon" />
            </Link>
            <a
              href="https://github.com/noorullah-data"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full hover:from-pink-600 hover:to-purple-600 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
            >
              View GitHub
              <Github className="ml-2 h-5 w-5" aria-label="GitHub icon" />
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-4 bg-gradient-to-b from-white to-purple-50/50 dark:from-gray-900 dark:to-purple-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium mb-4">
              PROJECTS
            </div>
            <h2 className="text-4xl font-bold mb-4">Explore My Work</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              A curated selection of projects showcasing my expertise in AI, and software development.
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center gap-3 mb-12 flex-wrap"
          >
            {categories.map(cat => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors glass ${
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

          {/* Projects Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                variants={itemVariants}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <motion.div
                  variants={cardHoverVariants}
                  initial="rest"
                  whileHover="hover"
                  className="glass p-6 rounded-xl bg-white/90 dark:bg-gray-800/90 shadow-md border border-purple-100 dark:border-purple-900/30"
                >
                  <div className="relative">
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} thumbnail`}
                      className="w-full h-48 object-cover rounded-t-xl mb-4"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = 'https://placehold.co/300x200/9333ea/ffffff?text=Image+Not+Found';
                      }}
                    />
                    {project.featured && (
                      <div className="absolute top-2 right-2 bg-purple-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                        Featured
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    {getIcon(project.category)}
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-xs font-medium text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 px-2 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:underline"
                    >
                      {project.category === 'Data Visualization' ? (
                        <BarChart2 className="w-5 h-5" aria-label="Bar chart icon" />
                      ) : (
                        <Github className="w-5 h-5" aria-label="GitHub icon" />
                      )}
                      {project.category === 'Data Visualization' ? 'View Dashboard' : 'View Code'}
                    </a>
                  )}
                </motion.div>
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
          <h2 className="text-4xl font-bold mb-4">Inspired by My Work?</h2>
          <p className="text-lg mb-8 max-w-3xl mx-auto">
            Let's collaborate to bring your ideas to life with cutting-edge AI and data science solutions.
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

export default Projects;
