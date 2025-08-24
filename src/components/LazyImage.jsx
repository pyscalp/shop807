import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * @typedef {Object} LazyImageProps
 * @property {string} src - The URL of the image.
 * @property {string} alt - The alt text for the image.
 * @property {string} [className=''] - Additional CSS classes.
 * @property {string} [placeholderColor='#D2B48C'] - Color for the placeholder background.
 */

/**
 * Lazy-loading image component with intersection observer.
 * @param {LazyImageProps} props
 */
const LazyImage = ({ src, alt, className = '', placeholderColor = '#D2B48C' }) => {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !imgRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = new Image();
            img.src = src;
            img.onload = () => {
              setLoaded(true);
            };
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '100px', // Load images when they are 100px from viewport
        threshold: 0.01,
      }
    );

    observer.observe(imgRef.current);

    return () => {
      if (imgRef.current) {
        observer.unobserve(imgRef.current);
      }
    };
  }, [src]);

  return (
    <motion.div
      ref={imgRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: loaded ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ backgroundColor: loaded ? 'transparent' : placeholderColor }}
    >
      {loaded ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy" // Native lazy loading as fallback/enhancement
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-text-light text-sm">
          Loading...
        </div>
      )}
    </motion.div>
  );
};

export default LazyImage;