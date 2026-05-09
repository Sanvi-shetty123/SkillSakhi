import React from 'react';

const Input = ({ label, error, className = '', ...props }) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label className="text-sm font-semibold text-gray-700 ml-1">
          {label}
        </label>
      )}
      <input
        className={`w-full bg-white/50 backdrop-blur-sm border ${
          error ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:border-brand-purple focus:ring-brand-purple/20'
        } rounded-xl py-3 px-4 text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-4 transition-all duration-300 shadow-sm`}
        {...props}
      />
      {error && (
        <span className="text-xs text-red-500 font-medium ml-1 animate-fade-in-up">
          {error}
        </span>
      )}
    </div>
  );
};

export default Input;
