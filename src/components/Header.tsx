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
            <Link href="/" className="text-lg md:text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-accent to-red-600 hover:opacity-80 transition cursor-pointer">
              PasTrèsNetflix
            </Link>
          </div>

          {/* Navigation (Visible everywhere now) */}
          <nav className="flex items-center space-x-8">
            {/* CTA Bouton */}
            <Link
              href="/movies"
              className="px-3 py-1.5 text-xs md:px-5 md:py-2 md:text-sm font-semibold text-white bg-accent rounded-md hover:bg-red-700 transition duration-300 shadow-lg transform hover:scale-105"
            >
              Voir le catalogue
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;