import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Typewriter from 'typewriter-effect';
import {
  Laptop,
  Monitor,
  Shield,
  Terminal,
  Server,
  Briefcase,
  Code,
  Mail,
  Calendar,
  Brain,
  Database,
  Stethoscope,
  BarChart,
  Globe,
  Wrench,
  Lightbulb,
  Check,
  Award,
  Clock,
  Users,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
// Import local placeholder image
import clientPlaceholder from '../assets/client.png'; // Adjust path if needed

// === Type Definitions ===
interface Skill {
  name: string;
  icon: React.FC<{ className?: string }>;
  level?: number;
}

interface Project {
  title: string;
  description: string;
  link: string;
  tags?: string[];
  featured?: boolean;
}

interface Blog {
  title: string;
  excerpt: string;
  link: string;
  date?: string;
}

interface Testimonial {
  name: string;
  organization: string;
  quote: string;
  image: string;
  rating: number;
  position?: string;
  country: string;
  flag: string;
}

interface Service {
  title: string;
  icon: React.FC<{ className?: string }>;
  description: string;
  tech: string[];
  benefits?: string[];
}

interface Stat {
  value: string;
  label: string;
  icon: React.FC<{ className?: string }>;
}

// === Static Data ===
// Skills data (unchanged)
const skillsData: Skill[] = [
 


];

// Projects data (unchanged)
const projectsData: Project[] = [
  
  {
    title: 'Motor Vehicle Registration Government of Sindh',
    description: 'Developed and optimized the Motor Vehicle Registration (MVR) Revamp System for the Sindh Excise & Taxation Department, creating RESTful APIs with Spring Boot, enhancing system performance and scalability, and contributing to architecture, code reviews, and mentoring junior developers.',
    link: '/projects',
    tags: ['Java', 'Spring Boot', 'Microservices', 'Spring Security', 'MySQL', 'Oracle', 'Angular', ],
    featured: true,
  },
 
];

// Blogs data (unchanged)
const blogsData: Blog[] = [
  {
    title: 'The Future of AI in Healthcare',
    excerpt: 'Exploring how AI can revolutionize medical diagnostics and treatment.',
    link: '/blog',
    date: 'April 15, 2025',
  },
  {
    title: 'Top 5 Data Visualization Tips',
    excerpt: 'Best practices for creating impactful visualizations with Tableau and Power BI.',
    link: '/blog',
    date: 'March 22, 2025',
  },
];

// Testimonials data with ui-avatars.com
const testimonialsData: Testimonial[] = [
  {
    name: 'Thomas P.',
    position: 'Marketing Analyst',
    organization: 'TipTop Consulting',
    quote:
      'Noorullah delivered exceptional Power BI dashboards that transformed our campaign reporting. His visualizations provided clear, actionable insights, streamlining our analytics process.',
    image: 'https://ui-avatars.com/api/?name=Thomas+P&size=80',
    rating: 5,
    country: 'United Kingdom',
    flag: '🇬🇧',
  },
  {
    name: 'Kawal W.',
    position: 'Data Scientist',
    organization: 'Unique Insights LLC',
    quote:
      'Noorullah created an interactive Power BI dashboard with remarkable speed and professionalism. His ability to incorporate feedback made the project a complete success.',
    image: 'https://ui-avatars.com/api/?name=Kawal+W&size=80',
    rating: 5,
    country: 'United States',
    flag: '🇺🇸',
  },
  {
    name: 'Arif C.',
    position: 'Business Intelligence Manager',
    organization: 'Arcleum Solutions',
    quote:
      'Noorullah’s data dashboard was both visually stunning and highly functional. Delivered in just two days, it significantly enhanced our decision-making capabilities.',
    image: 'https://ui-avatars.com/api/?name=Arif+C&size=80',
    rating: 5,
    country: 'United States',
    flag: '🇺🇸',
  },
  {
    name: 'Hassan K.',
    position: 'Data Analyst',
    organization: 'DataSync Enterprises',
    quote:
      'Noorullah’s expertise in data visualization is unparalleled. His interactive dashboard, delivered in 24 hours, provided clear insights that transformed our reporting process.',
    image: 'https://ui-avatars.com/api/?name=Hassan+K&size=80',
    rating: 5,
    country: 'Pakistan',
    flag: '🇵🇰',
  },
  {
    name: 'Nique T.',
    position: 'Project Lead',
    organization: 'TechTrend Innovations',
    quote:
      'Noorullah’s data dashboards were visually gorgeous and highly effective. His rapid delivery and attention to detail made our analytics process more efficient.',
    image: 'https://ui-avatars.com/api/?name=Nique+T&size=80',
    rating: 5,
    country: 'United States',
    flag: '🇺🇸',
  },
  {
    name: 'Nique T.',
    position: 'Project Lead',
    organization: 'TechTrend Innovations',
    quote:
      'Noorullah consistently delivers beautiful Tableau dashboards. His intuitive visualizations have become integral to our reporting, and his professionalism is outstanding.',
    image: 'https://ui-avatars.com/api/?name=Nique+T&size=80',
    rating: 5,
    country: 'United States',
    flag: '🇺🇸',
  },
  {
    name: 'Nique T.',
    position: 'Project Lead',
    organization: 'TechTrend Innovations',
    quote:
      'Noorullah is a hidden gem in data visualization. His dashboards are both beautiful and functional, delivered with exceptional speed. I’ll definitely work with him again.',
    image: 'https://ui-avatars.com/api/?name=Nique+T&size=80',
    rating: 5,
    country: 'United States',
    flag: '🇺🇸',
  },
  {
    name: 'Ahmed S.',
    position: 'Data Engineer',
    organization: 'SmartData Solutions',
    quote:
      'Noorullah’s Tableau dashboard provided clear, actionable insights into our data. His professionalism and rapid delivery made the project a resounding success.',
    image: 'https://ui-avatars.com/api/?name=Ahmed+S&size=80',
    rating: 5,
    country: 'Pakistan',
    flag: '🇵🇰',
  },
  {
    name: 'Dr. Sarah Bennett',
    position: 'Research Director',
    organization: 'MediStat Labs',
    quote:
      'Noorullah’s medical statistical analysis was pivotal for our clinical study. His ability to uncover critical patterns in complex datasets advanced our research significantly.',
    image: 'https://ui-avatars.com/api/?name=Sarah+Bennett&size=80',
    rating: 5,
    country: 'Canada',
    flag: '🇨🇦',
  },
  {
    name: 'Omar Hassan',
    position: 'AI Consultant',
    organization: 'FutureProof Tech',
    quote:
      'Noorullah developed a custom AI solution that automated our data processing pipeline. His technical expertise and timely delivery saved us significant resources.',
    image: 'https://ui-avatars.com/api/?name=Omar+Hassan&size=80',
    rating: 5,
    country: 'United Arab Emirates',
    flag: '🇦🇪',
  },
];

// Services data (unchanged)
const servicesData: Service[] = [
 {
    title: 'Java Spring Boot',
    icon: Server,
    description: 'Develop secure and scalable applications using Java Spring Boot, integrating microservices, REST APIs, and database solutions.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'Microservices', 'Hibernate', 'JPA'],
    benefits: ['Scalable backend architecture', 'Secure and optimized APIs', 'Enterprise-ready applications'],
},
{
    title: 'Full-Stack Web Development',
    icon: Laptop,
    description: 'Design and develop responsive and high-performance web applications with end-to-end solutions.',
    tech: ['Java', 'Spring Boot', 'Angular', 'HTML', 'CSS', 'JavaScript', 'MySQL', 'Oracle'],
    benefits: ['Modern responsive UI', 'Integrated backend and frontend', 'Improved user experience and performance'],
},
{
    title: 'Backend Development',
    icon: Database,
    description: 'Develop robust server-side logic, manage data storage, and implement APIs for enterprise applications.',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'Oracle', 'REST API', 'JUnit'],
    benefits: ['Efficient data management', 'Secure backend services', 'Reliable API performance'],
},
{
    title: 'Frontend Development',
    icon: Monitor,
    description: 'Create dynamic and interactive user interfaces with modern frameworks and responsive designs.',
    tech: ['Angular', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    benefits: ['Engaging user interfaces', 'Mobile-responsive layouts', 'Improved UX and accessibility'],
},

  {
    title: 'Custom AI Solutions',
    icon: Wrench,
    description: 'Develop bespoke AI solutions for automation, prediction, and optimization.',
    tech: ['TensorFlow', 'Keras', 'FastAPI'],
    benefits: ['Competitive advantage', 'Process automation', 'Cost reduction'],
  },
  {
    title: 'Consultation & Career Guidance',
    icon: Lightbulb,
    description: 'Get expert advice on AI, data science, and career growth in tech.',
    tech: ['Mentorship', 'Workshops', '1:1 Sessions'],
    benefits: ['Career acceleration', 'Skill gap assessment', 'Personalized roadmaps'],
  },
];

// Stats data (unchanged)
const statsData: Stat[] = [
  { value: '50+', label: 'Projects Completed', icon: Briefcase },
  { value: '15+', label: 'Happy Clients', icon: Users },
  { value: '3+', label: 'Years Experience', icon: Clock },
  { value: '8+', label: 'Certifications', icon: Award },
];

// === Animation Variants ===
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

const cardHoverVariants = {
  rest: { scale: 1, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)' },
  hover: {
    scale: 1.03,
    y: -5,
    boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
  },
};

// Carousel-specific animation variants for testimonials
const testimonialVariants = {
  center: {
    x: 0,
    opacity: 1,
    scale: 1.15,
    rotateY: 0,
    filter: 'blur(0px)',
    zIndex: 3,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 20,
      mass: 1,
      duration: 0.8,
    },
  },
  left: {
    x: '-35%',
    opacity: 0.7,
    scale: 0.85,
    rotateY: 5,
    filter: 'blur(2px)',
    zIndex: 1,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 22,
      mass: 1,
      duration: 0.8,
      delay: 0.1, // Slight stagger for side cards
    },
  },
  right: {
    x: '35%',
    opacity: 0.7,
    scale: 0.85,
    rotateY: -5,
    filter: 'blur(2px)',
    zIndex: 1,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 22,
      mass: 1,
      duration: 0.8,
      delay: 0.1, // Slight stagger for side cards
    },
  },
  hoverSide: {
    opacity: 0.85,
    scale: 0.9,
    filter: 'blur(1px)',
    transition: { type: 'spring', stiffness: 120, damping: 15, duration: 0.3 },
  },
};

const buttonVariants = {
  rest: { scale: 1 },
  hover: { scale: 1.1, transition: { duration: 0.2, yoyo: Infinity } },
};

// === Home Component ===
const Home: React.FC = () => {
  // State for carousel center testimonial index
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-scroll effect for testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonialsData.length);
    }, 5000); // Auto-scroll every 5 seconds
    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  // Handlers for manual navigation
  const handlePrev = useCallback(() => {
    setActiveTestimonial((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  }, []);

  const handleNext = useCallback(() => {
    setActiveTestimonial((prev) => (prev + 1) % testimonialsData.length);
  }, []);

  // Calculate indices for left, center, and right testimonials
  const leftIndex = (activeTestimonial - 1 + testimonialsData.length) % testimonialsData.length;
  const rightIndex = (activeTestimonial + 1) % testimonialsData.length;

  return (
    <div className="bg-gradient-to-br from-gray-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 text-gray-900 dark:text-gray-100 overflow-hidden relative">
      {/* Background Decorative Elements */}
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
          className="max-w-6xl w-full z-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants} className="text-center lg:text-left">
              <div className="mb-4 inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                Software Developer | AI Developer
              </div>
              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-400 text-transparent bg-clip-text"
              >
                Ayaz Ali
              </motion.h1>
              <motion.div
                variants={itemVariants}
                className="text-xl md:text-3xl text-gray-700 dark:text-gray-300 mb-4 h-12 flex items-center justify-center lg:justify-start"
              >
                <Typewriter
                  options={{
                    strings: [
                      'Software Developer ',
                      'AI Developer',
                      'Problem Solver ',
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
                className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-8"
              >
                I'm a passionate{' '}
                <span className="font-semibold text-purple-600 dark:text-purple-400">Software Developer & AI Innovator </span>. with a mission to build scalable and intelligent solutions. With a strong foundation in computer science and hands-on experience in modern frameworks,I’m dedicated to pushing the boundaries of technology to solve complex problems.
              </motion.p>
              <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <Link
                  to="/contact"
                  className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
                >
                  Get in Touch
                  <Mail className="ml-2 h-5 w-5" aria-label="Mail icon" />
                </Link>
                <a
                  href="https://calendar.google.com/calendar/appointments/schedules/AcZssZ1LeV_rumOUWa9Z2YNhxLi3QV-gqyDHsAClvDjS_3mIAcJKzKG8MST_LwvzltWHlytp0_Vo-Ow0?gv=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full hover:from-pink-600 hover:to-purple-600 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
                >
                  Book a Consultation
                  <Calendar className="ml-2 h-5 w-5" aria-label="Calendar icon" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center px-6 py-3 bg-transparent border-2 border-purple-500 text-purple-600 dark:text-purple-400 rounded-full hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-colors text-lg font-semibold"
                >
                  View Services
                  <ChevronRight className="ml-1 h-5 w-5" aria-label="Chevron right icon" />
                </a>
              </motion.div>
            </motion.div>
            <motion.div variants={itemVariants} className="hidden lg:block relative">
              <div className="w-full h-full relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-500/20 rounded-2xl filter blur-lg"></div>
                <div className="relative bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm p-6 rounded-2xl border border-white/20 dark:border-gray-700/20 shadow-xl">
                  <div className="flex flex-col space-y-4">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <div className="ml-2 text-sm text-gray-600 dark:text-gray-400 font-mono">~/ayaz-insights</div>
                    </div>
                    <div className="font-mono text-sm text-gray-700 dark:text-gray-300">
                      <div className="flex">
                        <span className="text-green-500 mr-2"></span> Writing clean code...
                      </div>
                      <div className="mt-1 flex">
                        <span className="text-green-500 mr-2"></span> Designing scalable architecture...
                      </div>
                      <div className="mt-1 flex">
                        <span className="text-green-500 mr-2"></span> Integrating AI models...
                      </div>
                      <div className="mt-1 flex">
                        <span className="text-green-500 mr-2"></span>{' '}
                        <span className="text-purple-500">Application performance: 90.% uptime</span>
                      </div>
                      <div className="mt-1 flex">
                        <span className="text-green-500 mr-2"></span>Automating workflows...
                      </div>
                      <div className="mt-1 flex">
                        <span className="text-green-500 mr-2"></span>Innovative solutions deployed!...
                      </div>
                      <div className="mt-1 flex">
                        <span className="text-green-500 mr-2"></span>{' '}
                        <span className="text-purple-500">Results ready!</span>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700 flex justify-between">
                      <div className="flex items-center space-x-2">
                        <Brain className="h-5 w-5 text-purple-500" aria-label="Brain icon" />
                        <span className="text-sm font-medium">Software & AI-Powered </span>
                      </div>
                      <div className="text-sm font-medium text-green-500">Complete</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {statsData.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                transition={{ delay: index * 0.1 }}
                className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-6 rounded-xl shadow-md border border-purple-100 dark:border-purple-900/30 flex flex-col items-center text-center"
              >
                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-4">
                  <stat.icon className="w-6 h-6 text-purple-600 dark:text-purple-400" aria-label={`${stat.label} icon`} />
                </div>
                <h3 className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-1">{stat.value}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Problem Solution Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-gray-50 to-purple-50/50 dark:from-gray-900 dark:to-purple-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="text-3xl font-bold mb-5">The exact style you want for a Software Developer & AI Innovator:</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
In today’s technology‑driven world, the difference between progress and falling behind lies in how effectively you turn ideas into intelligent, scalable software and AI solutions.            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-6 text-red-500 dark:text-red-400">The Challenges</h3>
              <ul className="space-y-4">
                { [
    'Rapidly evolving technologies and frameworks',
    'Transforming complex problems into practical AI solutions',
    'Managing large datasets and ensuring data quality',
    'Deploying AI models in real-world environments',
    'Balancing innovation with deadlines and limited resources',
  ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center mt-1 mr-3">
                      <span className="text-red-500 dark:text-red-400 text-xs">×</span>
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-6 text-green-500 dark:text-green-400">My Solutions</h3>
              <ul className="space-y-4">
                {[
    'Full-stack software development with modern, efficient architecture',
    'AI-powered solutions to automate tasks and uncover insights',
    'Scalable systems optimized for performance and reliability',
    'Seamless integration of AI models into live applications',
    'Continuous learning and innovation to stay ahead of trends',
  ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mt-1 mr-3">
                      <Check className="w-4 h-4 text-green-500 dark:text-green-400" aria-label="Checkmark icon" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

    <section id="skills" className="py-16 px-4">
  <div className="max-w-6xl mx-auto">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center mb-12"
    >
      <div className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium mb-4">
        EXPERTISE
      </div>
      <h2 className="text-4xl font-bold mb-4">Technical Skills</h2>
      <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
        Specialized knowledge and tools I use to deliver exceptional results across diverse projects.
      </p>
    </motion.div>

    {/* Skills Grid */}
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
      {[
        { name: 'Java Spring Boot', icon: Code, level: 5 },
        { name: 'Backend Development', icon: Server, level: 5 },
        { name: 'Frontend Development', icon: Code, level: 4 },
        { name: 'Programming Languages', icon: Terminal, level: 4 },
        { name: 'Database & Tools', icon: Database, level: 4 },
        { name: 'Cybersecurity', icon: Shield, level: 3 },
        { name: 'AI Development', icon: Brain, level: 3 },
        
      ].map((skill, index) => (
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
            <skill.icon className="w-10 h-10 text-purple-600 dark:text-purple-400 mb-4" aria-label={`${skill.name} icon`} />
          </motion.div>
          <p className="text-gray-800 dark:text-gray-200 font-medium text-center mb-3">{skill.name}</p>
          <div className="w-full flex justify-center">
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((level) => (
                <div
                  key={level}
                  className={`w-2 h-2 rounded-full ${
                    level <= (skill.level || 0) ? 'bg-purple-500 dark:bg-purple-400' : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>


     {/* Projects Section */}
<section
  id="projects"
  className="py-16 px-4 bg-gradient-to-b from-white to-purple-50/50 dark:from-gray-900 dark:to-purple-900/50"
>
  <div className="max-w-6xl mx-auto">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-center mb-12"
    >
      <div className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium mb-4">
        PORTFOLIO
      </div>
      <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
      <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
        A selection of my work showcasing innovative Software Developer & AI solutions.
      </p>
    </motion.div>

    {/* Centered Projects Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center place-items-center">
      {projectsData.map((project, index) => (
        <motion.div
          key={project.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true, amount: 0.4 }}
          className="group"
        >
          <motion.div
            variants={cardHoverVariants}
            initial="rest"
            whileHover="hover"
            className="h-full glass p-6 rounded-xl bg-white/90 dark:bg-gray-800/90 shadow-md text-left border border-purple-100 dark:border-purple-900/30"
          >
            <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              {project.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags?.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 px-2 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            <Link
              to={project.link}
              className="inline-flex items-center text-purple-600 dark:text-purple-400 hover:underline"
            >
              Learn More
              <ChevronRight
                className="ml-1 h-4 w-4"
                aria-label="Chevron right icon"
              />
            </Link>
          </motion.div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

      

      
      {/* Services Section */}
      <section id="services" className="py-16 px-4 bg-gradient-to-b from-white to-purple-50/50 dark:from-gray-900 dark:to-purple-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium mb-4">
              SERVICES
            </div>
            <h2 className="text-4xl font-bold mb-4">How I Can Help You</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Comprehensive solutions designed to address your specific challenges and drive measurable results.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.4 }}
                className="group"
              >
                <motion.div
                  variants={cardHoverVariants}
                  initial="rest"
                  whileHover="hover"
                  className="h-full glass p-6 rounded-xl bg-white/90 dark:bg-gray-800/90 shadow-md text-left relative overflow-hidden border border-purple-100 dark:border-purple-900/30"
                >
                  <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-purple-500 to-pink-500"></div>
                  <div className="pl-4">
                    <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full inline-block mb-4">
                      <service.icon className="w-6 h-6 text-purple-600 dark:text-purple-400" aria-label={`${service.title} icon`} />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{service.description}</p>

                    {service.benefits && (
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Key Benefits:</h4>
                        <ul className="space-y-1">
                          {service.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-start">
                              <Check
                                className="w-4 h-4 text-green-500 dark:text-green-400 mt-0.5 mr-2 flex-shrink-0"
                                aria-label="Checkmark icon"
                              />
                              <span className="text-sm text-gray-600 dark:text-gray-400">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mt-4">
                      <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Technologies:</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.tech.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-medium text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 px-2 py-1 rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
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
          <h2 className="text-3xl font-bold mb-3">Ready to build scalable and intelligent solutions?</h2>
          <p className="text-lg mb-8 max-w-3xl mx-auto">
            Create modern, secure, and high‑performance applications powered by cutting‑edge technology and AI.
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

export default Home;