import React from 'react';
import { Quote } from 'lucide-react';

const TestimonialCard = ({ quote, author, role, imageUrl }) => {
  return (
    <div className="relative bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mt-8">
      <div className="absolute -top-6 left-8 bg-gradient-to-r from-brand-purple to-brand-pink w-12 h-12 rounded-full flex items-center justify-center shadow-lg text-white">
        <Quote size={20} className="fill-current" />
      </div>
      
      <p className="text-gray-600 italic mb-6 mt-4 relative z-10">
        "{quote}"
      </p>
      
      <div className="flex items-center gap-4">
        {imageUrl ? (
          <img src={imageUrl} alt={author} className="w-12 h-12 rounded-full object-cover" />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-gray-100 to-gray-200 flex items-center justify-center text-gray-500 font-bold text-lg">
            {author.charAt(0)}
          </div>
        )}
        <div>
          <h4 className="font-bold text-gray-900">{author}</h4>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
