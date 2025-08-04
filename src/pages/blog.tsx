// import React, { useMemo, useState } from 'react';
// import { motion } from 'framer-motion';
// import { Link } from 'react-router-dom';
// import Typewriter from 'typewriter-effect';
// import { Share2, Heart, ExternalLink, Mail } from 'lucide-react';
// import { blogPosts, BlogPost } from '../utils/blogData';

// // Default thumbnail URL
// const DEFAULT_THUMBNAIL = "https://via.placeholder.com/300x200/6D28D9/FFFFFF?text=Blog+Post";

// // Generate fallback thumbnail
// const generateThumbnail = (title: string): string => {
//   if (typeof window === 'undefined') return DEFAULT_THUMBNAIL;
//   const canvas = document.createElement('canvas');
//   canvas.width = 300;
//   canvas.height = 200;
//   const ctx = canvas.getContext('2d');
//   if (!ctx) return DEFAULT_THUMBNAIL;
  
//   const gradient = ctx.createLinearGradient(0, 0, 300, 200);
//   gradient.addColorStop(0, '#6B7280');
//   gradient.addColorStop(1, '#9333EA');
//   ctx.fillStyle = gradient;
//   ctx.fillRect(0, 0, 300, 200);
//   ctx.fillStyle = '#FFFFFF';
//   ctx.font = 'bold 20px sans-serif';
//   ctx.textAlign = 'center';
//   ctx.textBaseline = 'middle';
//   const shortTitle = title.length > 30 ? `${title.slice(0, 27)}...` : title;
//   ctx.fillText(shortTitle, 150, 100, 280);
  
//   return canvas.toDataURL('image/png');
// };

// // Calculate reading time
// const getReadingTime = (text: string): number => {
//   const words = text.trim().split(/\s+/).length;
//   return Math.ceil(words / 200);
// };

// const Blog: React.FC = (): JSX.Element => {
//   // State for liked posts
//   const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
//   // State for failed image loads
//   // Removed unused variables

//   // Memoized sorted posts
//   const posts = useMemo(() => {
//     return blogPosts
//       .sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime())
//       .map(post => ({
//         ...post,
//         thumbnail: post.thumbnail || generateThumbnail(post.title),
//         readingTime: post.readingTime || getReadingTime(post.description),
//       }));
//   }, [blogPosts]);

//   // Handle like toggle
//   const handleLike = (link: string) => {
//     setLikedPosts(prev => {
//       const newLikes = new Set(prev);
//       if (newLikes.has(link)) newLikes.delete(link);
//       else newLikes.add(link);
//       return newLikes;
//     });
//   };

//   // Handle image error - use default thumbnail
//   const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
//     e.currentTarget.src = DEFAULT_THUMBNAIL;
//   };

//   // Handle share
//   const handleShare = (post: BlogPost) => {
//     if (navigator.share) {
//       navigator.share({
//         title: post.title,
//         text: post.description,
//         url: post.link,
//       }).catch(err => console.error('Share failed:', err));
//     } else if (navigator.clipboard) {
//       navigator.clipboard.writeText(post.link)
//         .then(() => alert('Link copied to clipboard!'))
//         .catch(() => alert('Failed to copy link.'));
//     } else {
//       alert('Sharing not supported.');
//     }
//   };

//   // Animation variants
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
//   };
//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { opacity: 1, y: 0 },
//   };
//   const cardHoverVariants = {
//     rest: { scale: 1, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' },
//     hover: { scale: 1.03, y: -5, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' },
//   };

//   return (
//     <div className="bg-gradient-to-br from-gray-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 text-gray-900 dark:text-gray-100 overflow-hidden relative font-sans">
//       {/* Background decor */}
//       <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
//         <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-400/10 dark:bg-purple-600/20 rounded-full filter blur-3xl"></div>
//         <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-pink-400/10 dark:bg-pink-600/20 rounded-full filter blur-3xl"></div>
//       </div>

//       {/* Hero Section */}
//       <section className="min-h-screen flex items-center justify-center p-4 pt-20 relative">
//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate="visible"
//           className="max-w-6xl w-full z-10 text-center"
//         >
//           <motion.div variants={itemVariants} className="mb-4">
//             <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-medium">
//               My Blog
//             </div>
//           </motion.div>
//           <motion.h1
//             variants={itemVariants}
//             className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 dark:text-white leading-normal font-sans"
//           >
//             Blog Insights
//           </motion.h1>
//           <motion.div
//             variants={itemVariants}
//             className="text-xl md:text-3xl text-gray-700 dark:text-gray-300 mb-6 h-12"
//           >
//             <Typewriter
//               options={{
//                 strings: ['AI Breakthroughs', 'Data Science', 'Tech Insights', 'Trends'],
//                 autoStart: true,
//                 loop: true,
//                 delay: 50,
//                 deleteSpeed: 30,
//               }}
//             />
//           </motion.div>
//           <motion.p
//             variants={itemVariants}
//             className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8"
//           >
//             Explore my curated posts on AI, data science, and technology trends. Stay updated and join the conversation!
//           </motion.p>
//           <motion.div
//             variants={itemVariants}
//             className="flex flex-wrap gap-4 justify-center"
//           >
//             <a
//               href="https://noorullahj.medium.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
//             >
//               View Profile
//               <ExternalLink className="ml-2 h-5 w-5" aria-label="External link" />
//             </a>
//             <Link
//               to="/contact"
//               className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full hover:from-pink-600 hover:to-purple-600 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
//             >
//               Get in Touch
//               <Mail className="ml-2 h-5 w-5" aria-label="Mail icon" />
//             </Link>
//           </motion.div>
//         </motion.div>
//       </section>

//       {/* Posts Section */}
//       <section id="posts" className="py-16 px-4 bg-gradient-to-b from-white to-purple-50/50 dark:from-gray-900 dark:to-purple-900/50">
//         <div className="max-w-6xl mx-auto">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="text-center mb-12"
//           >
//             <div className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-medium mb-4">
//               POSTS
//             </div>
//             <h2 className="text-4xl font-bold mb-4">Recent Articles</h2>
//             <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
//               Discover my latest writings on AI, data science, and technology.
//             </p>
//           </motion.div>

//           {Array.isArray(posts) && posts.length === 0 && (
//             <p className="text-center text-gray-600 dark:text-gray-300 text-lg">
//               No posts found. Add posts in blogData.ts.
//             </p>
//           )}

//           <motion.div
//             variants={containerVariants}
//             initial="hidden"
//             animate="visible"
//             className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
//           >
//             {Array.isArray(posts) && posts.map((post: BlogPost, index: number) => (
//               <motion.div
//                 key={post.link}
//                 variants={itemVariants}
//                 transition={{ delay: index * 0.1 }}
//                 className="group"
//               >
//                 <motion.div
//                   variants={cardHoverVariants}
//                   initial="rest"
//                   whileHover="hover"
//                   className="glass bg-white/90 dark:bg-gray-800/90 rounded-xl shadow-md overflow-hidden flex flex-col border border-purple-100 dark:border-purple-900/30"
//                 >
//                   <div className="relative">
//                     <img
//                       src={post.thumbnail || generateThumbnail(post.title)}
//                       alt={`${post.title} thumbnail`}
//                       loading="lazy"
//                       className="w-full h-48 object-cover"
//                       onError={handleImageError}
//                     />
//                     <div className="absolute top-2 right-2 bg-purple-600 text-white text-xs font-medium px-2 py-1 rounded-full">
//                       Blog
//                     </div>
//                   </div>
//                   <div className="p-6 flex-1 flex flex-col">
//                     <h3 className="text-xl font-semibold text-gray-900 dark:text-white line-clamp-2 mb-2 break-words group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
//                       {post.title}
//                     </h3>
//                     <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mb-4">
//                       {post.description}
//                     </p>
//                     <div className="flex flex-wrap gap-2 mb-4">
//                       {post.tags.map((tag: string) => (
//                         <span
//                           key={tag}
//                           className="px-2 py-1 text-xs font-medium text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 rounded-full"
//                         >
//                           {tag}
//                         </span>
//                       ))}
//                     </div>
//                     <div className="text-xs text-gray-500 dark:text-gray-400 mb-4 flex justify-between">
//                       <span>
//                         {new Date(post.pubDate).toLocaleDateString('en-US', {
//                           month: 'short',
//                           day: 'numeric',
//                           year: 'numeric',
//                         })}
//                       </span>
//                       <span>{post.readingTime} min read</span>
//                     </div>
//                     <div className="mt-auto flex justify-between items-center">
//                       <a
//                         href={post.link}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="text-purple-600 dark:text-purple-400 text-sm font-medium hover:underline"
//                       >
//                         Read Post
//                       </a>
//                       <div className="flex gap-3">
//                         <motion.button
//                           onClick={() => handleLike(post.link)}
//                           whileHover={{ scale: 1.1 }}
//                           whileTap={{ scale: 0.9 }}
//                           className={`p-1 ${likedPosts.has(post.link) ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'}`}
//                           aria-label={likedPosts.has(post.link) ? 'Unlike' : 'Like'}
//                         >
//                           <Heart
//                             className="w-5 h-5"
//                             fill={likedPosts.has(post.link) ? 'currentColor' : 'none'}
//                           />
//                         </motion.button>
//                         <motion.button
//                           onClick={() => handleShare(post)}
//                           whileHover={{ scale: 1.1 }}
//                           whileTap={{ scale: 0.9 }}
//                           className="p-1 text-gray-500 dark:text-gray-400"
//                           aria-label="Share"
//                         >
//                           <Share2 className="w-5 h-5" />
//                         </motion.button>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 px-4 bg-purple-600 text-white text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//         >
//           <h2 className="text-4xl font-bold mb-4">Enjoy My Posts?</h2>
//           <p className="text-lg mb-8 max-w-3xl mx-auto">
//             Check out my profile or contact me to collaborate on exciting projects.
//           </p>
//           <div className="flex flex-wrap gap-4 justify-center">
//             <a
//               href="https://noorullahj.medium.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="inline-flex items-center px-6 py-3 bg-white text-purple-600 rounded-full hover:bg-gray-100 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
//             >
//               View Profile
//               <ExternalLink className="ml-2 h-5 w-5" aria-label="External link" />
//             </a>
//             <Link
//               to="/contact"
//               className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full hover:from-pink-600 hover:to-purple-600 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
//             >
//               Contact Me
//               <Mail className="ml-2 h-5 w-5" aria-label="Mail icon" />
//             </Link>
//           </div>
//         </motion.div>
//       </section>
//     </div>
//   );
// };

// export default Blog;