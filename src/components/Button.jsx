import React from 'react';

/**
 * @param {{
 *   children: React.ReactNode;
 *   onClick?: () => void;
 *   variant?: 'primary' | 'secondary';
 *   className?: string;
 *   type?: 'button' | 'submit' | 'reset';
 * }} props
 */
const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button' }) => {
  const baseClasses = 'px-6 py-3 font-semibold rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary';
  
  const variantClasses = {
    primary: 'bg-accent text-primary hover:bg-yellow-300 focus:ring-accent',
    secondary: 'bg-tertiary text-light hover:bg-opacity-80 focus:ring-tertiary',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;