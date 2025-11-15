import React from 'react';
import { motion } from 'framer-motion';
import developerImage from '../assets/image.png';

const Hero = () => {
  // Smooth scroll function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-black-to-black from-purple-50 to-blue-100 dark:from-gray-900 dark:to-purple-900 transition-colors duration-300 py-8">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content - Now comes first in DOM for better mobile flow */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left mt-8 lg:mt-0"
          >
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 lg:mb-6 dark:text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Hi, I'm <span className="text-purple-600">Krishnam</span>
            </motion.h1>
            
            <motion.h2
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-gray-600 dark:text-gray-300 mb-6 lg:mb-8 font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Full Stack Developer
            </motion.h2>
            
            <motion.p
              className="text-base sm:text-lg md:text-xl text-gray-500 dark:text-gray-400 mb-8 lg:mb-12 leading-relaxed max-w-lg mx-auto lg:mx-0 px-2 sm:px-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              I create stunning web experiences with modern technologies and innovative design.
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <motion.button
                onClick={() => scrollToSection('projects')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-blue-800 transition-all duration-300 text-sm sm:text-base"
              >
                View Work
              </motion.button>
              <motion.button
                onClick={() => scrollToSection('contact')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-blue-800 dark:border-blue-500 text-black-600 dark:text-blue-500 px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900 transition-all duration-300 text-sm sm:text-base"
              >
                Contact Me
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Developer Image */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Background decorative element */}
              <div className="absolute -inset-3 sm:-inset-4 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full blur-lg sm:blur-xl opacity-20"></div>
              
              {/* Main image container */}
              <div className="relative">
                <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full shadow-xl lg:shadow-2xl transform rotate-3"></div>
                
                {/* Developer Image */}
                <motion.img
                  src={developerImage}
                  alt="Krishnam - Full Stack Developer"
                  className="absolute top-0 left-0 w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 object-cover rounded-full shadow-xl lg:shadow-2xl transform -rotate-3 border-4 border-white dark:border-gray-800"
                  whileHover={{ scale: 1.02, rotate: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;










// import React from 'react';
// import { motion } from 'framer-motion';
// import developerImage from '../assets/image.png';

// const Hero = () => {
//   // Smooth scroll function
//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     if (element) {
//       element.scrollIntoView({
//         behavior: 'smooth',
//         block: 'start',
//       });
//     }
//   };

//   return (
//     <section id="home" className="min-h-screen flex items-center justify-center bg-black-to-black from-purple-50 to-blue-100 dark:from-gray-900 dark:to-purple-900 transition-colors duration-300">
//       <div className="container mx-auto px-6">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           {/* Left Column - Text Content */}
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-center lg:text-left"
//           >
//             <motion.h1
//               className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 dark:text-white"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.2 }}
//             >
//               Hi, I'm <span className="text-purple-600">Krishnam</span>
//             </motion.h1>
            
//             <motion.h2
//               className="text-2xl md:text-3xl lg:text-4xl text-gray-600 dark:text-gray-300 mb-8 font-semibold"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.4 }}
//             >
//               Full Stack Developer
//             </motion.h2>
            
//             <motion.p
//               className="text-lg md:text-xl text-gray-500 dark:text-gray-400 mb-12 leading-relaxed max-w-lg mx-auto lg:mx-0"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.6 }}
//             >
//               I create stunning web experiences with modern technologies and innovative design.
//             </motion.p>
            
//             <motion.div
//               className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.8 }}
//             >
//               <motion.button
//                 onClick={() => scrollToSection('projects')}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-blue-800 transition-all duration-300"
//               >
//                 View Work
//               </motion.button>
//               <motion.button
//                 onClick={() => scrollToSection('contact')}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="border-2 border-blue-800 dark:border-blue-500 text-black-600 dark:text-blue-500 px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900 transition-all duration-300"
//               >
//                 Contact Me
//               </motion.button>
//             </motion.div>
//           </motion.div>

//           {/* Right Column - Developer Image */}
//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8, delay: 0.3 }}
//             className="flex justify-center lg:justify-end"
//           >
//             <div className="relative">
//               {/* Background decorative element */}
//               <div className="absolute -inset-4 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full blur-xl opacity-20"></div>
              
//               {/* Main image container */}
//               <div className="relative">
//                 <div className="w-80 h-80 md:w-96 md:h-96 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full shadow-2xl transform rotate-3"></div>
                
//                 {/* Developer Image */}
//                 <motion.img
//                   src={developerImage}
//                   alt="Krishnam - Full Stack Developer"
//                   className="absolute top-0 left-0 w-80 h-80 md:w-96 md:h-96 object-cover rounded-full shadow-2xl transform -rotate-3 border-4 border-white dark:border-gray-800"
//                   whileHover={{ scale: 1.02, rotate: 0 }}
//                   transition={{ duration: 0.3 }}
//                 />
//               </div>

              
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;



























// import React from 'react';
// import { motion } from 'framer-motion';

// const Hero = () => {
//   return (
//     <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-100 dark:from-gray-900 dark:to-purple-900 transition-colors duration-300">
//       <div className="container mx-auto px-6 text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <motion.h1
//             className="text-5xl md:text-7xl font-bold mb-6 dark:text-white"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.2 }}
//           >
//             Hi, I'm <span className="gradient-text">Krishnam</span>
//           </motion.h1>
          
//           <motion.h2
//             className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300 mb-8"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.4 }}
//           >
//             Full Stack Developer
//           </motion.h2>
          
//           <motion.p
//             className="text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-12"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.6 }}
//           >
//             I create stunning web experiences with modern technologies and innovative design.
//           </motion.p>
          
//           <motion.div
//             className="flex flex-col sm:flex-row gap-4 justify-center"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.8 }}
//           >
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
//             >
//               View Work
//             </motion.button>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="border-2 border-purple-600 dark:border-purple-400 text-purple-600 dark:text-purple-400 px-8 py-3 rounded-lg font-semibold hover:bg-purple-600 hover:text-white dark:hover:bg-purple-400 dark:hover:text-gray-900 transition-all duration-300"
//             >
//               Contact Me
//             </motion.button>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Hero;