import React from 'react';
import { motion } from 'framer-motion';
import GalleryGrid from '../components/GalleryGrid';
import { GALLERY_DATA } from '../utils/constants';

/**
 * Gallery page component.
 */
const Gallery = () => {
  return (
    <main className="bg-background py-16">
      <div className="container mx-auto px-4">
        <motion.h1
          className="text-5xl font-serif font-bold text-center text-primary-dark mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Galeri Kami
        </motion.h1>

        <motion.p
          className="text-lg text-text-light text-center mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Jelajahi koleksi sandal Arab kami yang memukau. Setiap pasang adalah perpaduan seni, tradisi, dan kenyamanan.
        </motion.p>

        <GalleryGrid images={GALLERY_DATA} />
      </div>
    </main>
  );
};

export default Gallery;