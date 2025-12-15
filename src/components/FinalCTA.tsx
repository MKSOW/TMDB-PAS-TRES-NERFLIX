// src/components/FinalCTA.tsx
import React from 'react';
import Link from 'next/link';

const FinalCTA: React.FC = () => {
  return (
    <section className="bg-surface-dark py-16 my-16">
      <div className="max-w-4xl mx-auto text-center px-4">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
          Prêt à plonger ?
        </h2>
        <p className="text-xl text-gray-400 mb-8">
          Découvrez les films les plus tendances du moment et trouvez votre prochaine obsession.
        </p>
        <Link 
          href="/movies"
          className="inline-block px-12 py-4 text-lg font-bold text-white bg-accent rounded-full 
                     hover:bg-red-700 transition duration-300 shadow-xl shadow-accent/30 
                     transform hover:scale-105"
        >
          Voir le Catalogue Complet
        </Link>
      </div>
    </section>
  );
};

export default FinalCTA;