import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-3.5 rounded-full font-bold transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-gradient-to-r from-brand-purple to-brand-pink text-white hover:opacity-90 hover:shadow-glow-purple focus:ring-brand-purple",
    secondary: "bg-white text-brand-purple border-2 border-brand-purple/20 hover:border-brand-purple hover:bg-brand-light focus:ring-brand-pink shadow-sm hover:shadow-glow-pink",
    ghost: "bg-transparent text-gray-600 hover:text-brand-purple hover:bg-brand-purple/5 focus:ring-brand-purple"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
