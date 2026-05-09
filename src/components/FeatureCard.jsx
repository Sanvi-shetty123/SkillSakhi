import React from 'react';

const FeatureCard = ({ icon: Icon, title, description, color = "purple" }) => {
  const colors = {
    purple: "text-brand-purple bg-brand-purple/10",
    pink: "text-brand-pink bg-brand-pink/10",
    orange: "text-orange-500 bg-orange-100",
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:-rotate-3 ${colors[color] || colors.purple}`}>
        <Icon size={28} />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;
