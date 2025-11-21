// src/components/Header.tsx
import React from 'react';
import Link from 'next/link';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-background-dark/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-accent to-red-600 hover:opacity-80 transition cursor-pointer">
              PasTrèsNetflix
            </Link>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-sm font-medium text-gray-300 hover:text-white transition duration-300">
              Accueil
            </Link>
            <Link href="/movies" className="text-sm font-medium text-gray-300 hover:text-white transition duration-300">
              Catalogue
            </Link>
            
            {/* CTA Bouton */}
            <Link 
              href="/movies"
              className="px-5 py-2 text-sm font-semibold text-white bg-accent rounded-md hover:bg-red-700 transition duration-300 shadow-lg transform hover:scale-105"
            >
              Voir le catalogue
            </Link>
          </nav>

          {/* Menu Mobile (Pour l'instant simple) */}
          <div className="md:hidden text-white">
             Menu
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;