import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      title: "Full Stack Development Freelancer",
      company: "Self-Employed",
      period: "2024 - Present",
      description: "Leading frontend development for enterprise clients, implementing modern frameworks, and mentoring junior developers."
    },
    {
      title: "Web Developer",
      company: "Digital Solutions LLC",
      period: "2024 - 2024",
      description: "Developed and maintained web applications for various clients, focusing on responsive design and performance optimization."
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white">Work Experience</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12">
            My professional journey so far
          </p>
          <div className="section-divider"></div>

          <div className="max-w-4xl mx-auto">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="mb-12 last:mb-0"
              >
                <div className="bg-white dark:bg-gray-700 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">{exp.title}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <p className="text-xl text-blue-700 dark:text-blue-400 font-semibold">{exp.company}</p>
                    <p className="text-gray-500 dark:text-gray-400">{exp.period}</p>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;