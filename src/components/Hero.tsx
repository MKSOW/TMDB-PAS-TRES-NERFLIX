// src/components/Hero.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const Hero: React.FC = () => {
  // 1. Tableau de nos images (assure-toi qu'elles sont dans /public)
  const heroImages = [
    '/hero-1.jpg',
    '/hero-2.jpg',
    '/hero-3.jpg',
    '/hero-4.jpg',
    '/hero-5.jpg',
    '/hero-6.jpg',
    '/hero-7.jpg',
    '/hero-8.jpg',
    '/hero-9.jpg',
    '/hero-10.jpg',
    '/hero-11.jpg',
    '/hero-12.jpg',
    '/hero-13.jpg',
    '/hero-14.jpg',
    '/hero-15.jpg',
    '/hero-16.jpg',
  ];

  // 2. State pour savoir quelle image afficher (0 = la première)
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // 3. Effect pour changer d'image toutes les 5 secondes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        // Si on est à la dernière image, on revient à 0, sinon on ajoute +1
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // 5000ms = 5 secondes

    // Nettoyage : on détruit le timer si le composant est démonté (bonne pratique)
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[85vh] w-full flex items-end justify-start overflow-hidden">
      
      {/* 1. IMAGES DE FOND AVEC TRANSITION */}
      {heroImages.map((image, index) => (
        <div 
          key={index}
          className={`absolute top-0 left-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out z-0
            ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}
          `}
          style={{ 
            backgroundImage: `url('${image}')` 
          }}
        />
      ))}

      {/* 2. OVERLAY (Dégradé) */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent z-10"></div>

      {/* 3. CONTENU */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 w-full">
        <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-white mb-4 border border-white/10">
          FILM TENDANCE
        </span>
        
        {/* Astuce : Tu pourrais aussi changer le titre dynamiquement plus tard */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 tracking-tight drop-shadow-lg">
          DÉCOUVREZ NOS HITS
        </h1>

        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed drop-shadow-md">
          Plongez dans une sélection exclusive de films et séries. De l'action frénétique aux drames poignants, tout est ici.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/movies" className="flex items-center justify-center px-8 py-3 bg-accent text-white rounded-lg font-semibold text-lg hover:bg-red-700 transition duration-300 shadow-lg hover:scale-105">
            ▶ Voir le catalogue
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;