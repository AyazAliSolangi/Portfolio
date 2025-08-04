import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { NavLink as RouterLink } from 'react-router-dom';
import {
  Home,
  User,
  Briefcase,
  Brain,
  BookOpen,
  Mail,
  Moon,
  Sun,
  Menu,
  X,
  ArrowUp,
  Github,
  Twitter,
  Linkedin,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

// -------------------------------
// Navigation, Legal, and Social Links
// -------------------------------

const navLinks = [
  { path: '/', label: 'Home', icon: 'Home' },
  { path: '/about', label: 'About', icon: 'User' },
  { path: '/projects', label: 'Projects', icon: 'Briefcase' },
  { path: '/skills', label: 'Skills', icon: 'Brain' },
  { path: '/blog', label: 'Blog', icon: 'BookOpen' },
  { path: '/contact', label: 'Contact', icon: 'Mail' },
];

const legalLinks = [
  { path: '/privacy', label: 'Privacy Policy' },
  { path: '/terms', label: 'Terms of Service' },
];

const socialLinks = [
  { icon: 'Github', url: 'https://github.com/yourusername' },
  { icon: 'Twitter', url: 'https://twitter.com/yourusername' },
  { icon: 'Linkedin', url: 'https://linkedin.com/in/yourusername' },
];

// Dynamically retrieve Lucide icon component by name
const getIcon = (iconName: string) => {
  const icons = {
    Home,
    User,
    Briefcase,
    Brain,
    BookOpen,
    Mail,
    Github,
    Twitter,
    Linkedin,
    ArrowUp,
  };
  return icons[iconName as keyof typeof icons];
};

// -------------------------------
// Header Component
// -------------------------------

const Header: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  // Animation variants for mobile menu
  const mobileMenuVariants = {
    open: {
      opacity: 1,
      y: 0,
      height: 'auto',
      transition: { duration: 0.3 },
    },
    closed: {
      opacity: 0,
      y: -20,
      height: 0,
      transition: { duration: 0.3 },
    },
  };

  // Scroll to top & close menu
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-700 shadow-lg"
    >
      {/* --- Header Container --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* --- Logo Section --- */}
        <RouterLink to="/" className="flex items-center space-x-2">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <Brain className="w-8 h-8 text-purple-500" />
          </motion.div>
          <span className="text-2xl font-semibold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
           Ayaz Ali
          </span>
        </RouterLink>

        {/* --- Desktop Navigation --- */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map(link => {
            const Icon = getIcon(link.icon);
            return (
              <RouterLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 dark:text-gray-300 hover:text-purple-500 hover:bg-white/20 dark:hover:bg-gray-800/20 transition-all ease-in-out ${
                    isActive ? 'text-purple-500 bg-white/20 dark:bg-gray-800/20' : ''
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{link.label}</span>
              </RouterLink>
            );
          })}
        </nav>

        {/* --- Theme & Menu Toggle --- */}
        <div className="flex items-center space-x-4">
          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className="p-2 rounded-full bg-white/20 dark:bg-gray-800/20 hover:bg-white/30 dark:hover:bg-gray-700/30 transition-colors"
            aria-label="Toggle Theme"
          >
            {isDark ? (
              <Sun className="w-6 h-6 text-yellow-400" />
            ) : (
              <Moon className="w-6 h-6 text-blue-400" />
            )}
          </motion.button>

          {/* Mobile Menu Toggle */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-600 dark:text-gray-300 z-50"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* --- Mobile Navigation Panel --- */}
      <motion.div
        initial="closed"
        animate={isOpen ? 'open' : 'closed'}
        variants={mobileMenuVariants}
        className="md:hidden absolute top-full left-0 w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-t border-gray-200 dark:border-gray-700 shadow-md overflow-hidden"
      >
        <div className="py-4 px-4">
          {/* Navigation Links */}
          <ul className="space-y-2">
            {navLinks.map(link => {
              const Icon = getIcon(link.icon);
              return (
                <li key={link.path}>
                  <RouterLink
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2 px-4 py-2 rounded-xl text-gray-600 dark:text-gray-300 hover:text-purple-500 hover:bg-white/20 dark:hover:bg-gray-800/20 transition-colors w-full ${
                        isActive ? 'text-purple-500 bg-white/20 dark:bg-gray-800/20' : ''
                      }`
                    }
                  >
                    <Icon className="w-5 h-5" />
                    <span>{link.label}</span>
                  </RouterLink>
                </li>
              );
            })}
          </ul>

          {/* Social Links */}
          <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-4">
            <div className="flex justify-center gap-4 mb-4">
              {socialLinks.map(social => {
                const Icon = getIcon(social.icon);
                return (
                  <a
                    key={social.url}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:text-purple-500 transition-colors"
                  >
                    <Icon className="w-6 h-6" />
                  </a>
                );
              })}
            </div>

            {/* Legal Links */}
            <div className="flex justify-center gap-4 mb-4">
              {legalLinks.map(link => (
                <RouterLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-sm text-gray-500 hover:text-purple-500"
                >
                  {link.label}
                </RouterLink>
              ))}
            </div>

            {/* Scroll to Top Button */}
            <div className="flex justify-center">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={scrollToTop}
                className="p-2 rounded-full bg-purple-500 text-white hover:bg-purple-600 transition-colors"
                aria-label="Scroll to Top"
              >
                <ArrowUp className="w-6 h-6" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Header;
