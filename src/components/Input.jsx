import React from 'react';

/**
 * @typedef {Object} InputProps
 * @property {string} id - The unique ID for the input.
 * @property {string} label - The label text for the input.
 * @property {string} [type='text'] - The type of the input (e.g., 'text', 'email', 'password').
 * @property {string} [placeholder=''] - The placeholder text for the input.
 * @property {string} [className=''] - Additional CSS classes for the input element.
 * @property {string} [labelClassName=''] - Additional CSS classes for the label element.
 * @property {string} [error=''] - Error message to display.
 * @property {boolean} [required=false] - Whether the input is required.
 * @property {React.Ref<HTMLInputElement>} [register] - Ref from react-hook-form's register.
 */

/**
 * Reusable Input component.
 * @param {InputProps} props
 */
const Input = React.forwardRef(({
  id,
  label,
  type = 'text',
  placeholder = '',
  className = '',
  labelClassName = '',
  error = '',
  required = false,
  ...rest
}, ref) => {
  return (
    <div className="mb-4">
      <label htmlFor={id} className={`block text-sm font-medium text-text mb-1 ${labelClassName}`}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        id={id}
        name={id}
        placeholder={placeholder}
        ref={ref}
        className={`w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary transition-all duration-200 ${className}`}
        {...rest}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input'; // Add display name for forwardRef

export default Input;