import { motion } from 'framer-motion';

/**
 * @typedef {Object} CardProps
 * @property {React.ReactNode} children - The content of the card.
 * @property {string} [className=''] - Additional CSS classes.
 * @property {boolean} [hoverEffect=true] - Whether to apply hover effects.
 */

/**
 * Reusable Card component.
 * @param {CardProps} props
 */
const Card = ({ children, className = '', hoverEffect = true }) => {
  const baseStyles = 'bg-white rounded-lg shadow-md p-6';
  const hoverStyles = hoverEffect ? 'transition-all duration-300 ease-in-out hover:shadow-lg hover:scale-[1.02]' : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className={`${baseStyles} ${hoverStyles} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;