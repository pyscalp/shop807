import { motion } from 'framer-motion';

/**
 * @typedef {Object} ButtonProps
 * @property {'primary' | 'secondary' | 'outline'} [variant='primary'] - The button's visual style.
 * @property {'small' | 'medium' | 'large'} [size='medium'] - The button's size.
 * @property {string} [className=''] - Additional CSS classes.
 * @property {React.ReactNode} children - The content of the button.
 * @property {boolean} [disabled=false] - Whether the button is disabled.
 * @property {() => void} [onClick] - Click handler.
 * @property {'button' | 'submit' | 'reset'} [type='button'] - Button type.
 */

/**
 * Reusable Button component with variants and sizes.
 * @param {ButtonProps} props
 */
const Button = ({
  variant = 'primary',
  size = 'medium',
  className = '',
  children,
  disabled = false,
  onClick,
  type = 'button',
}) => {
  const baseStyles = 'font-semibold rounded-md transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variantStyles = {
    primary: 'bg-primary text-white hover:bg-primary-dark focus:ring-primary',
    secondary: 'bg-secondary text-white hover:bg-secondary-dark focus:ring-secondary',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary',
  };

  const sizeStyles = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-5 py-2.5 text-base',
    large: 'px-7 py-3.5 text-lg',
  };

  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${disabledStyles} ${className}`}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {children}
    </motion.button>
  );
};

export default Button;