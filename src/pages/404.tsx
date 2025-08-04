// src/pages/404.tsx

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle } from 'lucide-react';

// Animation settings for parent container and child elements
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// 404 Not Found Component
const NotFound: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-gray-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 text-gray-900 dark:text-gray-100 flex items-center justify-center py-12 px-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center max-w-lg"
      >
        {/* Warning Icon */}
        <motion.div variants={itemVariants} className="mb-8">
          <AlertTriangle className="w-24 h-24 text-purple-500 mx-auto" />
        </motion.div>

        {/* 404 Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-purple-400 text-transparent bg-clip-text mb-4"
        >
          404
        </motion.h1>

        {/* Description */}
        <motion.h2
          variants={itemVariants}
          className="text-2xl md:text-3xl font-semibold text-gray-800 dark:text-white mb-4"
        >
          Page Not Found
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-gray-600 dark:text-gray-400 mb-8"
        >
          Oops! It looks like the page you're looking for doesn't exist. Let's get you back on track.
        </motion.p>

        {/* CTA: Back to Homepage */}
        <motion.div variants={itemVariants}>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-full hover:from-purple-700 hover:to-pink-600 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;
