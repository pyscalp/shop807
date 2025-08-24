import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

/**
 * Hero section component for the homepage.
 */
const Hero = () => {
  const sentence = "Kenyamanan & Keindahan Tradisi dalam Setiap Langkah".split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.5,
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      className="relative h-screen flex items-center justify-center text-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #D2B48C 0%, #B8860B 100%)', // Gradient background
      }}
    >
      {/* Background pattern/image overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url('/images/sandal-hero.svg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'grayscale(100%) brightness(50%)',
        }}
      ></div>

      <div className="relative z-10 p-4 max-w-4xl mx-auto">
        <motion.h1
          className="text-4xl md:text-6xl font-serif font-bold text-white mb-4 leading-tight"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          Toko Sandal Arab
        </motion.h1>

        <motion.p
          className="text-lg md:text-2xl text-accent mb-8 font-sans"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {sentence.map((word, index) => (
            <motion.span key={word + index} variants={itemVariants} className="inline-block mr-2">
              {word}
            </motion.span>
          ))}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5, ease: 'easeOut' }}
        >
          <Link to="/gallery">
            <Button variant="outline" size="large" className="border-white text-white hover:bg-white hover:text-primary">
              Lihat Koleksi Kami
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;