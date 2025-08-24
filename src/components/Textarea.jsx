import React from 'react';

/**
 * @typedef {Object} TextareaProps
 * @property {string} id - The unique ID for the textarea.
 * @property {string} label - The label text for the textarea.
 * @property {string} [placeholder=''] - The placeholder text for the textarea.
 * @property {string} [className=''] - Additional CSS classes for the textarea element.
 * @property {string} [labelClassName=''] - Additional CSS classes for the label element.
 * @property {string} [error=''] - Error message to display.
 * @property {boolean} [required=false] - Whether the textarea is required.
 * @property {number} [rows=4] - Number of rows for the textarea.
 * @property {React.Ref<HTMLTextAreaElement>} [register] - Ref from react-hook-form's register.
 */

/**
 * Reusable Textarea component.
 * @param {TextareaProps} props
 */
const Textarea = React.forwardRef(({
  id,
  label,
  placeholder = '',
  className = '',
  labelClassName = '',
  error = '',
  required = false,
  rows = 4,
  ...rest
}, ref) => {
  return (
    <div className="mb-4">
      <label htmlFor={id} className={`block text-sm font-medium text-text mb-1 ${labelClassName}`}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <textarea
        id={id}
        name={id}
        placeholder={placeholder}
        rows={rows}
        ref={ref}
        className={`w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary transition-all duration-200 ${className}`}
        {...rest}
      ></textarea>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
});

Textarea.displayName = 'Textarea'; // Add display name for forwardRef

export default Textarea;