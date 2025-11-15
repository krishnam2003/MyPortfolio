import React from 'react';
import { motion } from 'framer-motion';
import projectImage from '../assets/Screenshot 2025-11-11 185923.png';
import projectImage3 from '../assets/Screenshot 2025-10-16 222200.png';
import projectImage4 from '../assets/image1.png';
import projectImage2 from '../assets/Screenshot 2024-12-19 225147.png';
const Projects = () => {
  const projects = [
    {
      title: "CareerConnect - Empowering Your Job Search",
      description: "A dynamic career platform with company profiles, job listing management for employers, and a powerful candidate search with application tracking for job seekers.",
      technologies: ["React", "Node.js", "MongoDB", "Cloudinary", "Express", "Framer Motion"],
      demoLink: "https://careerconnect-job-search-3.onrender.com",
      codeLink: "https://github.com/krishnam2003/CareerConnect-Job-Search",
      image: projectImage
    },
    {
      title: "PortfolioGenie - Your Personal Portfolio Builder",
      description: "Transform your work into a professional portfolio website with ease. Our generator offers a simple drag-and-drop interface and instant publishing, so you can focus on your craft.",
      technologies: ["React", "Firebase", "Tailwind CSS", "TypeScript"],
      demoLink: "https://github.com/krishnam2003/PortfolioGen",
      codeLink: "https://portfolio-paletas.netlify.app/",
      image: projectImage3
    },
    {
      title: "DoctorMeds - Appointment & Medication Management",
      description: "An all-in-one patient portal for scheduling doctor appointments, managing medication schedules, and tracking prescription refills.",
      technologies: ["ReactJs", "NodeJs", "MongoDB", "ExpressJs"],
      demoLink: "#",
      codeLink: "https://github.com/krishnam2003/DOCTOR_MEDS",
      image: projectImage2
    },
    {
      title: "MyPortfolio",
      description: "A personal portfolio website showcasing my projects, skills, and experience as a full-stack developer.",
      technologies: ["ReactJs", "JavaScript", "EmailJs", "Tailwind CSS", "Google Drive"],
      demoLink: "https://my-portfolio-7j.vercel.app",
      codeLink: "https://github.com/krishnam2003/MyPortfolio",
      image: projectImage4
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white">My Projects</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12">
            A selection of my recent work
          </p>

          <div className="section-divider"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                {/* Project Image */}
                <div className="h-48 overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    whileHover={{ scale: 1.05 }}
                  />
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-gradient-to-r from-blue-800 to-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-3">
                    <motion.a
                      href={project.demoLink}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 bg-blue-700 text-white text-center py-2 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-300 text-sm"
                    >
                      App Preview
                    </motion.a>
                    <motion.a
                      href={project.codeLink}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 border-2 border-blue-600 text-black-600 dark:text-blue-400 dark:border-blue-400 text-center py-2 rounded-lg font-semibold hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900 transition-all duration-300 text-sm"
                    >
                      Code
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
































// import React from 'react';
// import { motion } from 'framer-motion';

// const Projects = () => {
//   const projects = [
//     {
//       title: "E-Commerce Platform",
//       description: "A full-featured online store with shopping cart, user authentication, and payment processing.",
//       technologies: ["React", "Node.js", "MongoDB", "Stripe"],
//       demoLink: "#",
//       codeLink: "#"
//     },
//     {
//       title: "Task Management App",
//       description: "A productivity application with drag-and-drop functionality and real-time updates.",
//       technologies: ["Vue.js", "Firebase", "Tailwind CSS", "WebSockets"],
//       demoLink: "#",
//       codeLink: "#"
//     },
//     {
//       title: "Fitness Tracker",
//       description: "A mobile app for tracking workouts, nutrition, and health metrics.",
//       technologies: ["React Native", "GraphQL", "MySQL", "Chart.js"],
//       demoLink: "#",
//       codeLink: "#"
//     }
//   ];

//   return (
//     <section id="projects" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
//       <div className="container mx-auto px-6">
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white">My Projects</h1>
//           <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12">
//             A selection of my recent work
//           </p>

//           <div className="section-divider"></div>

//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {projects.map((project, index) => (
//               <motion.div
//                 key={project.title}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: index * 0.2 }}
//                 viewport={{ once: true }}
//                 className="bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
//               >
//                 <div className="p-6">
//                   <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">{project.title}</h3>
//                   <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                  
//                   <div className="flex flex-wrap gap-2 mb-6">
//                     {project.technologies.map((tech) => (
//                       <span
//                         key={tech}
//                         className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium"
//                       >
//                         {tech}
//                       </span>
//                     ))}
//                   </div>

//                   <div className="flex space-x-4">
//                     <motion.a
//                       href={project.demoLink}
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       className="flex-1 bg-purple-600 text-white text-center py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors duration-300"
//                     >
//                       View Demo
//                     </motion.a>
//                     <motion.a
//                       href={project.codeLink}
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       className="flex-1 border-2 border-purple-600 text-purple-600 dark:text-purple-400 dark:border-purple-400 text-center py-2 rounded-lg font-semibold hover:bg-purple-600 hover:text-white dark:hover:bg-purple-400 dark:hover:text-gray-900 transition-all duration-300"
//                     >
//                       Code
//                     </motion.a>
//                   </div>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Projects;