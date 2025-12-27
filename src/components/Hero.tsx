import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Play } from 'lucide-react';

const heroImages = [
  'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg',
  'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg',
  'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg',
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {heroImages.map((image, idx) => (
        <motion.div
          key={idx}
          className="absolute inset-0 w-full h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: idx === currentImageIndex ? 1 : 0 }}
          transition={{ duration: 1 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${image})`,
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 bg-black/50" />
        </motion.div>
      ))}

      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Explore The World
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto"
          >
            Discover extraordinary destinations with our premium travel experiences
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-bold text-lg hover:shadow-xl transition-shadow"
            >
              Explore Now
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/20 hover:bg-white/30 text-white rounded-lg font-bold text-lg backdrop-blur-sm border border-white/30 flex items-center gap-2 transition-all"
            >
              <Play size={20} /> Watch Demo
            </motion.button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-12 flex justify-center gap-8 text-center"
          >
            <div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-4xl font-bold text-blue-400 mb-2"
              >
                500+
              </motion.div>
              <p className="text-gray-300">Destinations</p>
            </div>
            <div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
                className="text-4xl font-bold text-blue-400 mb-2"
              >
                50K+
              </motion.div>
              <p className="text-gray-300">Happy Travelers</p>
            </div>
            <div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                className="text-4xl font-bold text-blue-400 mb-2"
              >
                100+
              </motion.div>
              <p className="text-gray-300">Tour Packages</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#tours"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
      >
        <ChevronDown className="w-8 h-8 text-white" />
      </motion.a>
    </section>
  );
}
