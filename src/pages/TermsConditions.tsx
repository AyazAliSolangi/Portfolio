import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const TermsConditions: React.FC = () => {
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
            Terms & Conditions
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-gray-600 dark:text-gray-300 mb-8 text-center"
          >
            Last Updated: March 23, 2025
          </motion.p>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Acceptance of Terms
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              By accessing or using this portfolio website, operated by Noorullah Junejo, you agree
              to be bound by these Terms and Conditions. If you do not agree with any part of these
              terms, please do not use the website.
            </p>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Use of the Website
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              This website is intended to showcase my work in AI and Data Science, including
              projects, skills, and blog posts. You may use the site for personal, non-commercial
              purposes only. You are prohibited from:
            </p>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-200 leading-relaxed mt-2">
              <li>Copying or distributing content without permission.</li>
              <li>Using the site for unlawful activities (e.g., spamming, hacking).</li>
              <li>Attempting to access restricted areas of the site.</li>
            </ul>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Intellectual Property
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              All content on this website, including text, images, code, and project descriptions,
              is the intellectual property of Noorullah Junejo or licensed to me. You may not
              reproduce, distribute, or create derivative works without my explicit written consent.
            </p>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Collaboration Terms
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              If we collaborate on a project, any data, research, or materials you share with me
              will be:
            </p>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-200 leading-relaxed mt-2">
              <li>Kept secure and confidential, never shared without your consent.</li>
              <li>Used solely for the purpose of the agreed project.</li>
              <li>Protected with an NDA if requested—please contact me to arrange.</li>
            </ul>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Cookies & Analytics
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              This website uses cookies to optimize performance and collect analytics (e.g., Google
              Analytics). By using the site, you consent to the use of cookies as outlined in the{' '}
              <Link
                to="/privacy-policy"
                className="text-purple-600 dark:text-purple-400 hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Limitation of Liability
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              This website is provided “as is.” Noorullah Junejo shall not be liable for any
              damages, including but not limited to, loss of data, profits, or business
              opportunities, arising from your use of the site or reliance on its content.
            </p>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Governing Law
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              These terms are governed by the laws of [Your Country/Region], in alignment with
              global standards such as GDPR (EU) and CCPA (California). Any disputes will be
              resolved under this jurisdiction.
            </p>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Changes to These Terms
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              I may update these Terms and Conditions at any time. Changes will be effective
              immediately upon posting. Please review this page periodically for updates.
            </p>
          </motion.section>

          <motion.section variants={itemVariants} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Contact Information
            </h2>
            <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
              For questions about these Terms and Conditions, please contact me at{' '}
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
          name: 'Terms & Conditions - Noorullah Junejo',
          description:
            'Review the Terms and Conditions for using Noorullah Junejo’s AI and Data Science portfolio, including collaboration terms.',
          url: 'https://yourdomain.com/terms-conditions',
        })}
      </script>
    </div>
  );
};

export default TermsConditions;
