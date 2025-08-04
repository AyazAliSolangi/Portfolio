import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, ExternalLink, Mail, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';

// Environment variables for links (add in your .env file)
const SOCIALS = {
  github: import.meta.env.VITE_GITHUB_URL || 'https://github.com/nrjunejo',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || 'https://linkedin.com/in/nrjunejo',
  twitter: import.meta.env.VITE_TWITTER_URL || 'https://x.com/nrjunejo',
  tableau: import.meta.env.VITE_TABLEAU_URL || 'https://public.tableau.com/app/profile/nrjunejo/vizzes',
};

const EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'noorullah.data@gmail.com';

// Framer motion animation configs
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

const socialLinks = [
  { Icon: Github, href: SOCIALS.github, label: 'GitHub' },
  { Icon: Linkedin, href: SOCIALS.linkedin, label: 'LinkedIn' },
  { Icon: Twitter, href: SOCIALS.twitter, label: 'Twitter' },
  { Icon: ExternalLink, href: SOCIALS.tableau, label: 'Tableau' },
];

const Footer: React.FC = () => {
  const [showScroll, setShowScroll] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  // Handle scroll-to-top visibility
  useEffect(() => {
    const onScroll = () => setShowScroll(window.scrollY > 150);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 1500);
  };

  return (
    <footer className="bg-gray-900 text-gray-300 px-6 py-12 relative overflow-hidden z-10 shadow-inner">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Left Column: About */}
        <motion.div variants={fadeIn} initial="hidden" animate="visible">
          <h3 className="text-white text-2xl font-bold mb-3">Ayaz Ali</h3>
          <p className="text-sm text-purple-400 mb-2">Building the Future with Software & AI</p>
          <p className="text-sm text-gray-400 leading-relaxed">
           Software and AI solutions designed to solve real-world problems.
            <Link to="/contact" className="ml-1 text-purple-400 hover:underline">Let’s connect!</Link>
          </p>
        </motion.div>

        {/* Middle Column: Quick Links */}
        <motion.div variants={fadeIn} custom={1} initial="hidden" animate="visible">
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2">
            {[
              { label: 'Home', to: '/' },
              { label: 'About', to: '/about' },
              { label: 'Projects', to: '/projects' },
              { label: 'Skills', to: '/skills' },
              { label: 'Blog', to: '/blog' },
              { label: 'Contact', to: '/contact' },
            ].map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-gray-400 hover:text-purple-400 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Middle Column: Legal */}
        <motion.div variants={fadeIn} custom={2} initial="hidden" animate="visible">
          <h4 className="text-white font-semibold mb-3">Legal</h4>
          <ul className="space-y-2">
            {[
              { label: 'Privacy Policy', to: '/privacy-policy' },
              { label: 'Terms & Conditions', to: '/terms-conditions' },
              { label: 'Disclaimer', to: '/disclaimer' },
            ].map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-gray-400 hover:text-purple-400 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right Column: Social + Email */}
        <motion.div variants={fadeIn} custom={3} initial="hidden" animate="visible" className="text-center md:text-left">
          <h4 className="text-white font-semibold mb-3">Connect with Me</h4>
          <div className="flex justify-center md:justify-start space-x-4 mb-4">
            {socialLinks.map(({ Icon, href, label }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${label}`}
                className="text-gray-400 hover:text-purple-500 transition-transform transform hover:scale-110"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          <button
            onClick={handleCopyEmail}
            className="flex items-center justify-center gap-2 text-gray-400 hover:text-purple-400 transition-colors mx-auto md:mx-0"
          >
            <Mail className="w-5 h-5" />
            <span>{copySuccess ? 'Copied!' : 'Email Me'}</span>
          </button>
          <Link
            to="/contact"
            className="block mt-4 px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors w-fit mx-auto md:mx-0"
          >
            Hire Me
          </Link>
        </motion.div>
      </div>

      {/* Copyright */}
      <div className="mt-10 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Ayaz Ali. All rights reserved.
      </div>

      {/* Scroll to Top */}
      {showScroll && (
        <motion.button
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 p-3 bg-purple-600 text-white rounded-full shadow-lg hover:bg-purple-700 transition"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </footer>
  );
};

export default Footer;
