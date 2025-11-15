// import React from 'react';
// import { motion } from 'framer-motion';

// const Skills = () => {
//   const skillCategories = [
//     {
//       title: "Frontend Development",
//       description: "Building responsive and interactive user interfaces with modern frameworks.",
//       technologies: ["React", "Vue.js", "Angular", "TypeScript"]
//     },
//     {
//       title: "Backend Development",
//       description: "Creating robust server-side applications and RESTful APIs.",
//       technologies: ["Node.js", "Express", "Django", "Laravel"]
//     },
//     {
//       title: "Database Management",
//       description: "Designing and optimizing databases for performance and scalability.",
//       technologies: ["MongoDB", "PostgreSQL", "MySQL", "Firebase"]
//     },
//     {
//       title: "Mobile Development",
//       description: "Building cross-platform mobile applications with modern tools.",
//       technologies: ["React Native", "Flutter", "Ionic"]
//     },
//     {
//       title: "Cloud & DevOps",
//       description: "Deploying and managing applications in cloud environments.",
//       technologies: ["AWS", "Docker", "Kubernetes"]
//     },
//     {
//       title: "Tools & Technologies",
//       description: "Essential tools and technologies I use in my development workflow.",
//       technologies: ["Git & GitHub", "Webpack", "Figma"]
//     }
//   ];

//   return (
//     <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
//       <div className="container mx-auto px-6">
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white">My Skills</h1>
//           <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12">
//             Technologies I work with to bring ideas to life
//           </p>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {skillCategories.map((category, index) => (
//               <motion.div
//                 key={category.title}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//                 className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
//               >
//                 <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">{category.title}</h3>
//                 <p className="text-gray-600 dark:text-gray-300 mb-4">{category.description}</p>
//                 <div className="flex flex-wrap gap-2">
//                   {category.technologies.map((tech) => (
//                     <span
//                       key={tech}
//                       className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-sm font-medium"
//                     >
//                       {tech}
//                     </span>
//                   ))}
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Skills;

import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaReact, 
  FaVuejs, 
  FaAngular, 
  FaNodeJs, 
  FaAws,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaFigma
} from 'react-icons/fa';
import { 
  SiTypescript, 
  SiExpress, 
  SiDjango, 
  SiLaravel, 
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiFirebase,
  SiReact,
  SiFlutter,
  SiIonic,
  SiKubernetes,
  SiWebpack,
  SiRedux
} from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      description: "Building responsive and interactive user interfaces with modern frameworks.",
      technologies: [
        { name: "React", icon: <FaReact className="text-2xl" /> },
        { name: "Redux", icon: <SiRedux className="text-2xl" /> },
        { name: "Angular", icon: <FaAngular className="text-2xl" /> },
        { name: "TypeScript", icon: <SiTypescript className="text-2xl" /> }
      ]
    },
    {
      title: "Backend Development",
      description: "Creating robust server-side applications and RESTful APIs.",
      technologies: [
        { name: "Node.js", icon: <FaNodeJs className="text-2xl" /> },
        { name: "Express", icon: <SiExpress className="text-2xl" /> },
        { name: "Django", icon: <SiDjango className="text-2xl" /> }
      ]
    },
    {
      title: "Database Management",
      description: "Designing and optimizing databases for performance and scalability.",
      technologies: [
        { name: "MongoDB", icon: <SiMongodb className="text-2xl" /> },
        { name: "PostgreSQL", icon: <SiPostgresql className="text-2xl" /> },
        { name: "MySQL", icon: <SiMysql className="text-2xl" /> },
        { name: "Firebase", icon: <SiFirebase className="text-2xl" /> }
      ]
    },
    {
      title: "Cloud & DevOps",
      description: "Deploying and managing applications in cloud environments.",
      technologies: [
        { name: "AWS", icon: <FaAws className="text-2xl" /> },
        { name: "Docker", icon: <FaDocker className="text-2xl" /> },
        { name: "Kubernetes", icon: <SiKubernetes className="text-2xl" /> }
      ]
    },
    {
      title: "Tools & Technologies",
      description: "Essential tools and technologies I use in my development workflow.",
      technologies: [
        { name: "Git & GitHub", icon: <FaGithub className="text-2xl" /> },
        { name: "Webpack", icon: <SiWebpack className="text-2xl" /> },
        { name: "Figma", icon: <FaFigma className="text-2xl" /> }
      ]
    }
  ];

  

  // Icon colors mapping for better visual appeal
  const getIconColor = (techName) => {
    const colors = {
      'React': 'text-blue-500',
      'Vue.js': 'text-green-500',
      'Angular': 'text-red-500',
      'TypeScript': 'text-blue-600',
      'Node.js': 'text-green-600',
      'Express': 'text-gray-600',
      'Django': 'text-green-700',
      'Laravel': 'text-red-600',
      'MongoDB': 'text-green-500',
      'PostgreSQL': 'text-blue-700',
      'MySQL': 'text-blue-600',
      'Firebase': 'text-yellow-500',
      'React Native': 'text-blue-400',
      'Flutter': 'text-blue-400',
      'Ionic': 'text-blue-600',
      'AWS': 'text-orange-500',
      'Docker': 'text-blue-500',
      'Kubernetes': 'text-blue-600',
      'Git & GitHub': 'text-gray-700',
      'Webpack': 'text-blue-500',
      'Figma': 'text-purple-500'
    };
    return colors[techName] || 'text-purple-500';
  };

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white">My Skills</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12">
            Technologies I work with to bring ideas to life
          </p>
          <div className="section-divider"></div>

          {/* Main Skills Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-700 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-600"
              >
                <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">{category.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  {category.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {category.technologies.map((tech) => (
                    <motion.div
                      key={tech.name}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="flex items-center gap-2 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border border-purple-200 dark:border-purple-800 px-4 py-3 rounded-lg group hover:border-purple-400 dark:hover:border-purple-400 transition-all duration-300"
                    >
                      <div className={getIconColor(tech.name)}>
                        {tech.icon}
                      </div>
                      <span className="text-gray-700 dark:text-gray-300 font-semibold text-sm group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
                        {tech.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Horizontal Divider */}
          <div className="border-t border-gray-300 dark:border-gray-600 my-12"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;