import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-5xl mx-auto glass p-6 rounded-xl bg-white/90 dark:bg-gray-800/90 shadow-md">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.h1
            variants={itemVariants}
            className="text-4xl font-bold text-gray-800 dark:text-white mb-6 text-center"
          >
            Privacy Policy
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-gray-600 dark:text-gray-400 mb-6 text-center"
          >
            Last Updated: March 23, 2025
          </motion.p>

          <motion.section variants={itemVariants} className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
              Introduction
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              Welcome to Noorullah Junejo’s portfolio! As an AI and Data Science expert, I
              prioritize your privacy and data security. This Privacy Policy explains how I collect,
              use, and protect your information—whether you’re browsing my site, submitting a
              contact form, or collaborating on innovative projects. It aligns with global standards
              like GDPR (EU) and CCPA (California).
            </p>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
              1. Information I Collect
            </h2>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300">
              <li>
                <strong>Personal Data:</strong> Name, email, and message from the contact form to
                respond to you.
              </li>
              <li>
                <strong>Analytics Data:</strong> Cookies and tools like Google Analytics track usage
                (e.g., pages visited, device info) to optimize site performance and SEO.
              </li>
              <li>
                <strong>Collaboration Data:</strong> If we work together, your research, project
                data, or tasks shared with me are collected solely for analysis and project success.
              </li>
            </ul>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
              2. How I Use Your Information
            </h2>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300">
              <li>Reply to inquiries via the contact form.</li>
              <li>Improve site experience and SEO with analytics.</li>
              <li>
                Analyze collaboration data securely for project outcomes—never shared elsewhere.
              </li>
            </ul>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
              3. Cookies
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              I use cookies to enhance UX, optimize performance, and analyze traffic:
            </p>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300">
              <li>
                <strong>Essential Cookies:</strong> Enable navigation and core features.
              </li>
              <li>
                <strong>Performance Cookies:</strong> Anonymous data for analytics and speed
                improvements.
              </li>
              <li>
                <strong>Functional Cookies:</strong> Personalize your experience (e.g., theme
                preferences).
              </li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300 mt-2">
              Manage them via the consent prompt.
            </p>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
              4. Collaboration Assurance
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              If we collaborate, your research, data, and project details are safe with me. I
              guarantee:
            </p>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300">
              <li>
                <strong>Security:</strong> Stored securely, never shared without consent.
              </li>
              <li>
                <strong>Confidentiality:</strong> Available for an NDA if needed—just ask!
              </li>
              <li>
                <strong>Purpose:</strong> Used only for our agreed project goals.
              </li>
            </ul>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
              5. Data Sharing
            </h2>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300">
              <li>No selling of your data.</li>
              <li>
                Shared only with trusted providers (e.g., email services, analytics) or if legally
                required.
              </li>
            </ul>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
              6. Your Rights
            </h2>
            <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300">
              <li>
                Access, correct, or delete your data email at <b>noorullah.data@gmail.com</b>.
              </li>
              <li>Opt out of cookies/analytics via the prompt or browser settings.</li>
            </ul>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
              7. Security
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              HTTPS encryption and secure practices protect your data, including collaboration
              inputs.
            </p>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-3">
              8. Contact
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              Questions? Reach me at <b>noorullah.data@gmail.com</b>.
            </p>
          </motion.section>
        </motion.div>
      </div>

      {/* SEO Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Privacy Policy - Noorullah Junejo',
          description:
            'Learn how Noorullah Junejo protects your privacy and secures collaboration data in this AI and Data Science portfolio.',
          url: 'https://yourdomain.com/privacy-policy',
        })}
      </script>
    </div>
  );
};

export default PrivacyPolicy;
