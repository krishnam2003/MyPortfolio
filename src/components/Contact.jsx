// import React from 'react';
// import { motion } from 'framer-motion';
// import { 
//   FaMapMarkerAlt, 
//   FaEnvelope, 
//   FaPhone, 
//   FaGithub, 
//   FaLinkedin, 
//   FaTwitter, 
//   FaInstagram,
//   FaPaperPlane
// } from 'react-icons/fa';

// const Contact = () => {
//   return (
//     <section id="contact" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
//       <div className="container mx-auto px-6">
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="max-w-6xl mx-auto"
//         >
//           <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white">Get In Touch</h1>
//           <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12">
//             Have a project in mind or want to collaborate? Let's talk!
//           </p>

//           <div className="grid lg:grid-cols-2 gap-12">
//             {/* Contact Form */}
//             <motion.div
//               initial={{ opacity: 0, x: -50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//             >
//               <form className="space-y-6">
//                 <div>
//                   <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">Your Name</label>
//                   <input
//                     type="text"
//                     className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors duration-300"
//                     placeholder="Enter your name"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">Email Address</label>
//                   <input
//                     type="email"
//                     className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors duration-300"
//                     placeholder="Enter your email"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">Your Message</label>
//                   <textarea
//                     rows="6"
//                     className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors duration-300"
//                     placeholder="Enter your message"
//                   ></textarea>
//                 </div>
//                 <motion.button
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   type="submit"
//                   className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
//                 >
//                   <FaPaperPlane className="text-lg" />
//                   Send Message
//                 </motion.button>
//               </form>
//             </motion.div>

//             {/* Contact Information */}
//             <motion.div
//               initial={{ opacity: 0, x: 50 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.6 }}
//               viewport={{ once: true }}
//               className="space-y-8"
//             >
//               <div className="space-y-6">
//                 {/* Location */}
//                 <motion.div
//                   whileHover={{ scale: 1.02, x: 5 }}
//                   className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-300"
//                 >
//                   <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
//                     <FaMapMarkerAlt className="w-5 h-5 text-white" />
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-gray-700 dark:text-gray-300">Location</h3>
//                     <p className="text-gray-600 dark:text-gray-400">San Francisco, California</p>
//                   </div>
//                 </motion.div>

//                 {/* Email */}
//                 <motion.div
//                   whileHover={{ scale: 1.02, x: 5 }}
//                   className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-300"
//                 >
//                   <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
//                     <FaEnvelope className="w-5 h-5 text-white" />
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-gray-700 dark:text-gray-300">Email</h3>
//                     <p className="text-gray-600 dark:text-gray-400">hello@example.com</p>
//                   </div>
//                 </motion.div>

//                 {/* Phone */}
//                 <motion.div
//                   whileHover={{ scale: 1.02, x: 5 }}
//                   className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-300"
//                 >
//                   <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
//                     <FaPhone className="w-5 h-5 text-white" />
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-gray-700 dark:text-gray-300">Phone</h3>
//                     <p className="text-gray-600 dark:text-gray-400">+1 (555) 123-4567</p>
//                   </div>
//                 </motion.div>
//               </div>

//               {/* Social Media */}
//               <div>
//                 <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-6 text-xl">Follow Me</h3>
//                 <div className="flex space-x-4">
//                   {[
//                     { platform: 'GitHub', icon: <FaGithub className="w-5 h-5" />, color: 'hover:bg-gray-700' },
//                     { platform: 'LinkedIn', icon: <FaLinkedin className="w-5 h-5" />, color: 'hover:bg-blue-600' },
//                     { platform: 'Twitter', icon: <FaTwitter className="w-5 h-5" />, color: 'hover:bg-blue-400' },
//                     { platform: 'Instagram', icon: <FaInstagram className="w-5 h-5" />, color: 'hover:bg-pink-600' }
//                   ].map((social) => (
//                     <motion.a
//                       key={social.platform}
//                       href="#"
//                       whileHover={{ scale: 1.2, y: -5 }}
//                       whileTap={{ scale: 0.9 }}
//                       className={`w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 ${social.color} hover:text-white transition-all duration-300 shadow-md hover:shadow-lg`}
//                       aria-label={social.platform}
//                     >
//                       {social.icon}
//                     </motion.a>
//                   ))}
//                 </div>
//               </div>

//               {/* Additional Info */}
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 whileInView={{ opacity: 1 }}
//                 transition={{ duration: 0.6, delay: 0.4 }}
//                 viewport={{ once: true }}
//                 className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 p-6 rounded-lg border border-purple-200 dark:border-purple-800"
//               >
//                 <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Let's Connect!</h4>
//                 <p className="text-gray-600 dark:text-gray-400 text-sm">
//                   I'm always open to discussing new opportunities, creative projects, or just having a friendly chat about technology.
//                 </p>
//               </motion.div>
//             </motion.div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Contact;



import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaMapMarkerAlt, 
  FaEnvelope, 
  FaPhone, 
  FaGithub, 
  FaLinkedin, 
  FaTwitter, 
  FaInstagram,
  FaPaperPlane,
  FaCheck,
  FaExclamationTriangle,
  FaSpinner
} from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error'
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message should be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Replace these with your actual EmailJS credentials
      const result = await emailjs.send(
        EMAILJS_SERVICE_ID, // Get from EmailJS dashboard
        EMAILJS_TEMPLATE_ID, // Get from EmailJS dashboard
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: 'Krishnam Singh',
          reply_to: formData.email
        },
        EMAILJS_PUBLIC_KEY // Get from EmailJS dashboard
      );

      if (result.status === 200) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
        
        // Auto-hide success message after 5 seconds
        setTimeout(() => {
          setSubmitStatus(null);
        }, 5000);
      }
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitStatus('error');
      
      // Auto-hide error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { 
      platform: 'GitHub', 
      icon: <FaGithub className="w-5 h-5" />, 
      url: 'https://github.com/krishnam2003', 
      color: 'hover:bg-gray-700' 
    },
    { 
      platform: 'LinkedIn', 
      icon: <FaLinkedin className="w-5 h-5" />, 
      url: 'https://www.linkedin.com/in/krishnam-singh-09a80628b', 
      color: 'hover:bg-blue-600' 
    },
    { 
      platform: 'Twitter', 
      icon: <FaTwitter className="w-5 h-5" />, 
      url: 'https://x.com/KrishnamBagh_17', 
      color: 'hover:bg-blue-400' 
    },
    { 
      platform: 'Instagram', 
      icon: <FaInstagram className="w-5 h-5" />, 
      url: 'https://instagram.com/krishnamsinghbaghel4286', 
      color: 'hover:bg-pink-600' 
    }
  ];

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt className="w-5 h-5 text-white" />,
      title: 'Location',
      content: 'Bhopal, Madhya Pradesh',
      description: 'Based in the heart of tech innovation'
    },
    {
      icon: <FaEnvelope className="w-5 h-5 text-white" />,
      title: 'Email',
      content: 'baghelkrishnam54@gmail.com',
      description: 'Drop me a line anytime'
    },
    {
      icon: <FaPhone className="w-5 h-5 text-white" />,
      title: 'Phone',
      content: '+91 7974719389',
      description: 'Mon - Fri, 9am - 6pm IST'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 dark:text-white">Get In Touch</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 text-center mb-12">
            Have a project in mind or want to collaborate? Let's talk!
          </p>
          <div className="section-divider"></div>

          {/* Status Messages */}
          {submitStatus === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 max-w-2xl mx-auto"
            >
              <div className="flex items-center gap-3">
                <FaCheck className="text-green-500 text-xl flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-green-800 dark:text-green-300">Message Sent Successfully!</h4>
                  <p className="text-green-600 dark:text-green-400 text-sm">
                    Thank you for your message. I'll get back to you within 24 hours.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {submitStatus === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 max-w-2xl mx-auto"
            >
              <div className="flex items-center gap-3">
                <FaExclamationTriangle className="text-red-500 text-xl flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-red-800 dark:text-red-300">Something went wrong!</h4>
                  <p className="text-red-600 dark:text-red-400 text-sm">
                    Please try again later or contact me directly at baghelkrishnam54@gmail.com
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors duration-300 ${
                      errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors duration-300 ${
                      errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors duration-300 ${
                      errors.message ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                    placeholder="Enter your message"
                  ></textarea>
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
                  className={`w-full bg-blue-500 from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold shadow-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                    isSubmitting ? 'opacity-75 cursor-not-allowed' : 'hover:shadow-xl'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <FaSpinner className="text-lg animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="text-lg" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={item.title}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-300 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-700 dark:text-gray-300">{item.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{item.content}</p>
                      <p className="text-gray-500 dark:text-gray-500 text-sm mt-1">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Media */}
              <div>
                <h3 className="font-bold text-gray-800 dark:text-gray-200 mb-6 text-xl">Follow Me</h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.2, y: -5 }}
                      whileTap={{ scale: 0.9 }}
                      className={`w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 ${social.color} hover:text-white transition-all duration-300 shadow-md hover:shadow-lg`}
                      aria-label={`Follow on ${social.platform}`}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Additional Info */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800"
              >
                <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Let's Connect!</h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  I'm always open to discussing new opportunities, creative projects, or just having a friendly chat about technology.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;



