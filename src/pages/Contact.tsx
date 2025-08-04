import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Linkedin, Github, Twitter } from 'lucide-react';
import emailjs from '@emailjs/browser';

// Store sensitive keys in environment variables (create .env file)
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  // Input sanitization to prevent XSS
  const sanitizeInput = (input: string) => {
    return input.replace(/[<>&"']/g, '');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const sanitizedValue = sanitizeInput(e.target.value);
    setFormData(prev => ({ ...prev, [e.target.name]: sanitizedValue }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setSubmitMessage('Configuration error. Please try again later.');
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY,
      );
      // UPDATED: Changed name in the submission message
      setSubmitMessage(`Thanks, ${formData.name}! I'll reply soon. - Ayaz Ali`);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setSubmitMessage('Something went wrong. Try again!');
      console.error('EmailJS Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-purple-50 dark:from-gray-900 dark:to-purple-900 text-gray-900 dark:text-gray-100 py-12 px-6 flex items-center justify-center">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl w-full"
      >
        <motion.div variants={itemVariants} className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-500">
            Let’s Connect
          </h1>
          <p className="mt-3 text-lg text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            Reach out for collaborations or inquiries!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            variants={itemVariants}
            className="glass p-6 rounded-2xl bg-white/80 dark:bg-gray-800/80 shadow-lg"
          >
            <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white flex items-center">
              <MapPin className="w-6 h-6 text-purple-500 mr-2" />
              Contact Info
            </h2>
            <div className="space-y-6">
              <motion.div whileHover={{ x: 5 }} className="flex items-center space-x-4">
                <Mail className="w-5 h-5 text-purple-500" />
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200">Email</p>
                  <a
                    href="mailto:ayazsolangi697@gmail.com"
                    className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
                  >
                    ayazsolangi697@gmail.com
                  </a>
                </div>
              </motion.div>
              <motion.div whileHover={{ x: 5 }} className="flex items-center space-x-4">
                <MapPin className="w-5 h-5 text-purple-500" />
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200">Location</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Pakistan (Remote/Relocatable)
                  </p>
                </div>
              </motion.div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Socials</p>
                <div className="flex space-x-4">
                  {[
                    // UPDATED: Changed LinkedIn and other social media links
                    { Icon: Linkedin, url: 'https://linkedin.com/in/ayaz-ali-36963819b' },
                    { Icon: Github, url: 'https://github.com/ayaz-ali' },
                    { Icon: Twitter, url: 'https://twitter.com/ayaz-ali' },
                  ].map(({ Icon, url }, index) => (
                    <motion.a
                      key={index}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      className="text-purple-500 hover:text-purple-700"
                    >
                      <Icon className="w-6 h-6" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="glass p-6 rounded-2xl bg-white/80 dark:bg-gray-800/80 shadow-lg"
          >
            <h2 className="text-xl font-semibold mb-6 text-gray-800 dark:text-white flex items-center">
              <Mail className="w-6 h-6 text-purple-500 mr-2" />
              Drop a Message
            </h2>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                maxLength={50}
                className="w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                maxLength={100}
                className="w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                required
                maxLength={500}
                rows={4}
                className="w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none resize-none"
              />
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-2 rounded-lg text-white text-sm font-medium ${
                  isSubmitting
                    ? 'bg-purple-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-indigo-500 hover:from-purple-700 hover:to-indigo-600'
                }`}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </motion.button>
            </form>
            {submitMessage && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-3 text-sm text-gray-600 dark:text-gray-400 text-center"
              >
                {submitMessage}
              </motion.p>
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
