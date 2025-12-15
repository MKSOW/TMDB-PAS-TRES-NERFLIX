// src/components/ArgumentCard.tsx
import React from 'react';

interface ArgumentCardProps {
  icon: string; 
  title: string;
  description: string;
}

const ArgumentCard: React.FC<ArgumentCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-surface-dark p-6 rounded-xl shadow-2xl border-t-4 border-accent/70 
                    transform transition duration-300 hover:scale-[1.03] hover:shadow-accent/50">
      
      {/* Icône (Grande et en couleur accent) */}
      <div className="text-4xl text-accent mb-4">
        {icon}
      </div>
      
      {/* Titre */}
      <h3 className="text-xl font-bold text-text-light mb-2">
        {title}
      </h3>
      
      {/* Description */}
      <p className="text-gray-400">
        {description}
      </p>
    </div>
  );
};

export default ArgumentCard;