// src/components/Loader.tsx
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex justify-center items-center my-20">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-accent"></div>
      <p className="ml-4 text-xl text-gray-400">
        Chargement des films...
      </p>
    </div>
  );
};

export default Loader;