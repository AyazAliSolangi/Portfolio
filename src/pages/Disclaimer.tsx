import React from 'react';
import { motion } from 'framer-motion';

const Disclaimer: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.h1
            variants={itemVariants}
            className="text-4xl font-bold text-gray-900 dark:text-white mb-6 text-center"
          >
            Disclaimer
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-gray-600 dark:text-gray-300 mb-8 text-center"
          >
            Last Updated: March 23, 2025
          </motion.p>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              General Information
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              The content on this portfolio website, owned and operated by Noorullah Junejo, is for
              general informational purposes only. While I strive to provide accurate and up-to-date
              information, I make no warranties or representations about the completeness, accuracy,
              reliability, or availability of the content, including but not limited to project
              descriptions, blog posts, and skills showcased.
            </p>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              No Professional Advice
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              The information provided on this website, including blog posts and project insights,
              does not constitute professional advice. It is not a substitute for consulting with a
              qualified professional in AI, Data Science, or any other field. You should not rely on
              this content for making decisions without seeking appropriate professional guidance.
            </p>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              External Links
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              This website may contain links to external sites (e.g., GitHub, Tableau, LinkedIn). I
              am not responsible for the content, accuracy, or practices of these third-party
              websites. Accessing these links is at your own risk, and I encourage you to review
              their respective terms and privacy policies.
            </p>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Limitation of Liability
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              Noorullah Junejo shall not be liable for any direct, indirect, incidental,
              consequential, or punitive damages arising from your use of this website or reliance
              on its content. This includes, but is not limited to, errors, omissions, or any loss
              or damage incurred as a result of using the information provided.
            </p>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Changes to This Disclaimer
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              I reserve the right to update or modify this disclaimer at any time without prior
              notice. Changes will be effective immediately upon posting. It is your responsibility
              to review this page periodically for updates.
            </p>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Contact Information
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              If you have any questions about this disclaimer, please contact me at{' '}
              <a
                href="mailto:noorullah.data@gmail.com"
                className="text-purple-600 dark:text-purple-400 hover:underline"
              >
                noorullah.data@gmail.com
              </a>
              .
            </p>
          </motion.section>
        </motion.div>
      </div>

      {/* SEO Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Disclaimer - Noorullah Junejo',
          description:
            'Read the disclaimer for Noorullah Junejo’s AI and Data Science portfolio, covering content usage and liability.',
          url: 'https://yourdomain.com/disclaimer',
        })}
      </script>
    </div>
  );
};

export default Disclaimer;
