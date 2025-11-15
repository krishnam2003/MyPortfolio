import React from 'react';
import { motion } from 'framer-motion';
import { FaLightbulb, FaPalette } from 'react-icons/fa';
import developerImage from '../assets/image.png';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white">About Me</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12">
            Get to know more about my background and passion
          </p>
          
          <div className="section-divider"></div>
          
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Image */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="flex justify-center lg:justify-start"
              >
                <div className="relative">
                  <div className="w-80 h-80 bg-gradient-to-br from-purple-400 to-blue-500 rounded-2xl shadow-2xl transform rotate-3"></div>
                  <div className="absolute top-0 left-0 w-80 h-80 bg-gray-300 dark:bg-gray-600 rounded-2xl shadow-2xl transform -rotate-3 bg-[url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80')] bg-cover bg-center">
                    {/* This will show a placeholder image. Replace the URL with your actual image */}
                     <img
                      src={developerImage}
                      alt="About Me"
                      className="w-full h-full object-cover rounded-2xl border-4 border-white dark:border-gray-900"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Right Column - Content */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 dark:text-white">My Journey</h2>
                  <div className="text-gray-600 dark:text-gray-300 space-y-4 text-lg leading-relaxed">
                    <p>
                      I'm a passionate full-stack developer. My journey started with basic 
                      HTML/CSS websites and has evolved into building complex web applications with 
                      modern frameworks.
                    </p>
                    <p>
                      When I'm not coding, you can find me exploring new technologies, contributing to 
                      open-source projects, or sharing my knowledge through tech blogs and tutorials. 
                      I believe in continuous learning and pushing the boundaries of what's possible on the web.
                    </p>
                  </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                  {/* Innovative Feature */}
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full flex items-center justify-center">
                        <FaLightbulb className="text-white text-xl" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white">Innovative</h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      I love creating unique solutions to complex problems with cutting-edge technologies.
                    </p>
                  </motion.div>

                  {/* Design Oriented Feature */}
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-700 rounded-full flex items-center justify-center">
                        <FaPalette className="text-white text-xl" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white">Design Oriented</h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      Beautiful design and user experience are at the heart of everything I create.
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;



























// import React from 'react';
// import { motion } from 'framer-motion';

// const About = () => {
//   return (
//     <section id="about" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
//       <div className="container mx-auto px-6">
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white">About Me</h1>
//           <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12">
//             Get to know more about my background and passion
//           </p>
          
//           <div className="section-divider"></div>
          
//           <div className="max-w-4xl mx-auto">
//             <h2 className="text-2xl md:text-3xl font-bold mb-6 dark:text-white">My Journey</h2>
//             <div className="text-gray-600 dark:text-gray-300 space-y-4">
//               <p>
//                 I'm a passionate full-stack developer with over 5 years of experience creating 
//                 digital solutions for businesses around the world. My journey started with basic 
//                 HTML/CSS websites and has evolved into building complex web applications with 
//                 modern frameworks.
//               </p>
//               <p>
//                 When I'm not coding, you can find me exploring new technologies, contributing to 
//                 open-source projects, or sharing my knowledge through tech blogs and tutorials. 
//                 I believe in continuous learning and pushing the boundaries of what's possible on the web.
//               </p>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default About;