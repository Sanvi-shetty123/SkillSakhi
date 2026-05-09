import React from 'react';

const FeatureCard = ({ icon: Icon, title, description, color = "purple" }) => {
  const colors = {
    purple: "text-brand-purple bg-brand-purple/10",
    pink: "text-brand-pink bg-brand-pink/10",
    orange: "text-orange-500 bg-orange-100",
  };

  return (
    <div className="glass-card rounded-2xl p-8 transition-all duration-500 group">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6 group-hover:shadow-lg ${colors[color] || colors.purple}`}>
        <Icon size={28} />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-brand-purple transition-colors">{title}</h3>
      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;
