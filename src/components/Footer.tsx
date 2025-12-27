import { motion } from 'framer-motion';
import { Plane, Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const footerLinks = {
    Company: ['About Us', 'Careers', 'Blog', 'Press'],
    Support: ['Contact', 'FAQ', 'Booking Help', 'Refunds'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
    Social: [
      { icon: Facebook, label: 'Facebook' },
      { icon: Twitter, label: 'Twitter' },
      { icon: Instagram, label: 'Instagram' },
      { icon: Linkedin, label: 'LinkedIn' },
    ],
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12"
        >
          <motion.div variants={itemVariants}>
            <div className="flex items-center space-x-2 mb-4">
              <Plane className="h-8 w-8 text-blue-500" />
              <span className="text-2xl font-bold text-white">TravelHub</span>
            </div>
            <p className="text-gray-400 text-sm">
              Explore the world with our premium travel experiences and unforgettable adventures.
            </p>
          </motion.div>

          {Object.entries(footerLinks).map(([category, links]) =>
            category !== 'Social' ? (
              <motion.div key={category} variants={itemVariants}>
                <h3 className="font-semibold text-white mb-4">{category}</h3>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : null
          )}
        </motion.div>

        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="border-t border-slate-700 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; 2025 TravelHub. All rights reserved.
            </p>

            <div className="flex gap-4">
              {footerLinks.Social.map(({ icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href="#"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 bg-slate-800 text-gray-400 hover:text-blue-400 rounded-lg transition-colors"
                  title={label}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={scrollToTop}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 p-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-shadow z-40"
      >
        <ArrowUp size={24} />
      </motion.button>
    </footer>
  );
}
