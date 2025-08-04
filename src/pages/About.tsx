import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Code,
  Globe,
  BookOpen,
  Briefcase,
  Award,
  Mail,
  Calendar,
  ChevronRight,
} from 'lucide-react';

// Custom Typewriter component to avoid external library dependency
// This component animates the typing of a given text string.
const Typewriter = ({ text, speed = 50, onComplete }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeoutId = setTimeout(() => {
        setDisplayedText(prevText => prevText + text.charAt(index));
        setIndex(prevIndex => prevIndex + 1);
      }, speed);
      return () => clearTimeout(timeoutId);
    } else if (onComplete) {
      onComplete();
    }
  }, [index, text, speed, onComplete]);

  return <span className="font-mono">{displayedText}</span>;
};


// Types
interface TimelineEvent {
  period: string;
  title: string;
  description: string;
  icon: React.FC<{ className?: string }>;
}

interface Skill {
  name: string;
  level: number; // Proficiency level 1-5
}

interface SkillCategory {
  category: string;
  skills: Skill[];
}

interface Certification {
  name: string;
  issuer: string;
  year: string;
}

interface ResearchInterest {
  name: string;
  description: string;
}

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

const cardHoverVariants = {
  rest: { scale: 1, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)' },
  hover: {
    scale: 1.03,
    y: -5,
    boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)'
  }
};

// Data
const timelineData: TimelineEvent[] = [
  {
    period: 'Jul 2024 - Present',
    title: 'Java Developer - Sapphire Consulting Services',
    description: 'Responsible for designing, developing, and maintaining robust and scalable web applications using Java, Spring Boot, and Hibernate. Focused on backend development, REST API creation, and database management.',
    icon: Briefcase,
  },
  {
    period: 'Aug 2023 - Mar 2024',
    title: 'Intern - HHR-CM Lab, NCRA',
    description: 'Assisted in research on haptics and robotics, developed and tested robotic systems, analyzed sensor data for predictive maintenance, and collaborated on AI-driven robotics solutions.',
    icon: Code,
  },
  {
    period: 'Jun 2023 - Jan 2024',
    title: 'Data Analyst - Fiverr',
    description: 'Provided freelance data analysis services, generating actionable insights using Excel, Power BI, and Tableau. Conducted statistical analysis, predictive modeling, and created interactive dashboards for clients.',
    icon: Globe,
  },
  {
    period: 'Feb 2023 - Jun 2023',
    title: 'Junior Software Developer - National Incubation Center',
    description: 'Developed software solutions for a financial services firm, authored user interface designs, and monitored application performance to resolve critical bugs and prevent outages.',
    icon: Briefcase,
  },
  {
    period: 'Oct 2019 - Oct 2023',
    title: 'BS Computer Science - NED University of Engineering & Technology',
    description: 'Completed a Bachelor of Science in Computer Science and Information Technology, specializing in areas such as AI, data science, and software engineering.',
    icon: BookOpen,
  },
];

const skillsData: SkillCategory[] = [
  {
    category: 'Programming Languages',
    skills: [
      { name: 'Java', level: 5 },
      { name: 'Python', level: 5 },
      { name: 'JavaScript', level: 4 },
      { name: 'SQL', level: 5 },
    ],
  },
  {
    category: 'Web & Backend Development',
    skills: [
      { name: 'Spring Boot', level: 5 },
      { name: 'Spring Framework', level: 5 },
      { name: 'Microservices', level: 4 },
      { name: 'Hibernate', level: 4 },
      { name: 'HTML & CSS', level: 4 },
    ],
  },
  {
    category: 'Frontend Development',
    skills: [
      { name: 'JavaScript', level: 4 },
      { name: 'React', level: 3 },
      { name: 'Angular', level: 3 },
      { name: 'TypeScript', level: 3 },
      { name: 'Bootstrap & Tailwind', level: 4 },
    ],
  },
  {
    category: 'Data & Analytics',
    skills: [
      { name: 'Data Visualization', level: 5 },
      { name: 'Power BI', level: 5 },
      { name: 'Tableau', level: 4 },
      { name: 'Excel', level: 5 },
      { name: 'Statistical Analysis', level: 4 },
    ],
  },
  {
    category: 'AI & Machine Learning',
    skills: [
      { name: 'Deep Learning', level: 4 },
      { name: 'Machine Learning', level: 5 },
      { name: 'CNNs', level: 4 },
      { name: 'NLP', level: 4 },
    ],
  },
];

const certificationsData: Certification[] = [
  { name: 'Google Data Analytics Professional Certificate', issuer: 'Google - Coursera', year: '2023' },
  { name: 'Google Cybersecurity Professional Certificate', issuer: 'Google - Coursera', year: '2023' },
  { name: 'Google Project Management Professional Certificate', issuer: 'Google - Coursera', year: '2023' },
  { name: 'Introduction to Artificial Intelligence (AI)', issuer: 'IBM - Coursera', year: '2022' },
  { name: 'Introduction to Blockchain Technologies', issuer: 'INSEAD - Coursera', year: '2022' },
  { name: 'AI Machine Learning Specialization', issuer: 'Stanford University & DeepLearning.AI', year: '2023' },
];

const researchInterests: ResearchInterest[] = [
  {
    name: 'Data Science',
    description: 'Utilizing statistical analysis and machine learning to extract actionable insights from data.',
  },
  {
    name: 'Artificial Intelligence',
    description: 'Developing intelligent systems and algorithms for automation and advanced problem-solving.',
  },
  {
    name: 'Machine Learning',
    description: 'Building and optimizing predictive models for a variety of applications, from finance to healthcare.',
  },
  {
    name: 'Computer Science',
    description: 'Advancing core computer science principles through research in algorithms and software architecture.',
  },
];


const App: React.FC = () => {
  const [currentTypewriterText, setCurrentTypewriterText] = useState(0);
  const typewriterStrings = [
    'A software developer & AI developer Specialist',
    'A Java & Spring Boot Specialist',
    'A Frontend & Backend developer Expert',
    'An AI & Robotics Enthusiast',
    'A Backend Development Expert',
  ];

  const handleTypewriterComplete = () => {
    setTimeout(() => {
      setCurrentTypewriterText((prevIndex) => (prevIndex + 1) % typewriterStrings.length);
    }, 2000); // 2-second pause before starting the next string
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
              About Ayaz Ali
            </div>
          </motion.div>
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl font-bold mb-5 bg-gradient-to-r from-purple-500 via-pink-400 to-purple-200 text-transparent bg-clip-text"
          >
            Software Developer & AI Innovator
          </motion.h1>
          <motion.div
            variants={itemVariants}
            className="text-xl md:text-3xl text-gray-700 dark:text-gray-300 mb-6 h-12"
          >
            <Typewriter 
                key={currentTypewriterText} 
                text={typewriterStrings[currentTypewriterText]} 
                onComplete={handleTypewriterComplete} 
            />
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8"
          >
            I'm  Ayaz Ali , a motivated Software Developer and AI Innovator who believes in the power of code to create a smarter world. With a strong foundation in programming and practical experience in AI, I'm focused on delivering solutions that are not only efficient but also brilliantly engineered.
         </motion.p>
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center">
            <a 
              href="mailto:ayazsolangi697@gmail.com" 
              className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl" 
            >
              Get in Touch
              <Mail className="ml-2 h-5 w-5" aria-label="Mail icon" />
            </a>
            <a
              href="https://www.linkedin.com/in/ayaz-ali-36963819b"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full hover:from-pink-600 hover:to-purple-600 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
            >
              View LinkedIn
              <Globe className="ml-2 h-5 w-5" aria-label="Globe icon" />
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Timeline Section */}
      <section id="experience" className="py-16 px-4 bg-gradient-to-b from-white to-purple-50/50 dark:from-gray-900 dark:to-purple-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium mb-4">
              JOURNEY
            </div>
            <h2 className="text-4xl font-bold mb-4">My Professional Journey</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              From academic achievements to professional experience, here’s a look at my career path.
            </p>
          </motion.div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-purple-200 dark:bg-purple-800 h-full"></div>
            {timelineData.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, amount: 0.4 }}
                className={`mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className="w-5/12"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-purple-500 dark:bg-purple-400 rounded-full border-4 border-white dark:border-gray-900"></div>
                <motion.div
                  variants={cardHoverVariants}
                  initial="rest"
                  whileHover="hover"
                  className="w-5/12 glass p-6 rounded-xl bg-white/90 dark:bg-gray-800/90 shadow-md border border-purple-100 dark:border-purple-900/30"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <event.icon className="w-5 h-5 text-purple-500" aria-label={`${event.title} icon`} />
                    <p className="text-xs text-purple-500 font-medium uppercase">{event.period}</p>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">{event.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{event.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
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
            <h2 className="text-4xl font-bold mb-4">My Skillset</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              A comprehensive set of technical and analytical skills honed through education and experience.
            </p>
          </motion.div>
          <div className="space-y-12">
            {skillsData.map((category, catIndex) => (
              <div key={category.category}>
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-2xl font-semibold text-gray-800 dark:text-white mb-6"
                >
                  {category.category}
                </motion.h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {category.skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      variants={skillVariants}
                      initial="hidden"
                      whileInView="visible"
                      whileHover={{ scale: 1.05 }}
                      transition={{ delay: (catIndex * category.skills.length + index) * 0.1 }}
                      viewport={{ once: true, amount: 0.6 }}
                      className="glass p-6 rounded-xl bg-white/90 dark:bg-gray-800/90 shadow-md hover:shadow-lg hover:bg-purple-50 dark:hover:bg-purple-900/50 flex flex-col items-center border border-purple-100 dark:border-purple-900/30"
                    >
                      <p className="text-gray-800 dark:text-gray-200 font-medium text-center mb-3">{skill.name}</p>
                      <div className="flex space-x-1">
                        {[1, 2, 3, 4, 5].map((level) => (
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
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-16 px-4 bg-gradient-to-b from-white to-purple-50/50 dark:from-gray-900 dark:to-purple-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium mb-4">
              CREDENTIALS
            </div>
            <h2 className="text-4xl font-bold mb-4">Certifications</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Industry-recognized credentials that validate my expertise.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificationsData.map((cert, index) => (
              <motion.div
                key={cert.name}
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
                  className="glass p-6 rounded-xl bg-white/90 dark:bg-gray-800/90 shadow-md border border-purple-100 dark:border-purple-900/30 text-left"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <Award className="w-5 h-5 text-purple-500" aria-label="Certification icon" />
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                      {cert.name}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Issuer: {cert.issuer}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">Year: {cert.year}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Interests Section */}
      <section id="research" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium mb-4">
              PASSIONS
            </div>
            <h2 className="text-4xl font-bold mb-4">Research Interests</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Areas where I aim to make a significant impact through innovation and discovery.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {researchInterests.map((interest, index) => (
              <motion.div
                key={interest.name}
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
                  className="glass p-6 rounded-xl bg-white/90 dark:bg-gray-800/90 shadow-md border border-purple-100 dark:border-purple-900/30 text-left"
                >
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors mb-3">
                    {interest.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{interest.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
export default App;
