// src/components/MovieCard.tsx
import React from 'react';
import Link from 'next/link';
import Image from 'next/image'; 
import { Movie } from '@/lib/tmdb'; 

import { TMDB_IMAGE_BASE_URL, POSTER_SIZE } from '@/lib/tmdb'; 

// Définition des Props (obligatoire avec TypeScript !)
interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  // Le chemin complet vers l'image du poster
  const posterUrl = movie.poster_path 
    ? `${TMDB_IMAGE_BASE_URL}${POSTER_SIZE}${movie.poster_path}`
    : '/placeholder-poster.jpg'; 

  // Affichage de la note arrondie à 1 décimale
  const rating = movie.vote_average.toFixed(1);

  return (
    // <Link> pour naviguer vers la page détail (même si elle n'existe pas encore)
    <Link href={`/movies/${movie.id}`} className="block group relative rounded-lg overflow-hidden shadow-xl 
                                                    bg-surface-dark transition duration-300 hover:scale-[1.02] 
                                                    transform hover:shadow-accent/40 border-2 border-transparent hover:border-accent/50">
      
      {/* Image du Poster */}
      <div className="aspect-[2/3] w-full relative">
        <Image
          src={posterUrl}
          alt={`Affiche du film ${movie.title}`}
          fill // Rempli tout le conteneur
          sizes="(max-width: 640px) 50vw, 20vw" // Optimisation responsive
          className="object-cover transition-opacity duration-500 group-hover:opacity-80"
          priority={false} // Pas prioritaire sur la page d'accueil
        />
      </div>

      {/* Détails et Note (Overlay) */}
      <div className="p-3 text-center">
        <h3 className="text-md font-semibold text-text-light truncate group-hover:text-accent transition">
          {movie.title}
        </h3>
        
        {/* Affichage de la Note */}
        <div className="mt-2 flex items-center justify-center text-sm font-bold text-yellow-400">
          <span className="mr-1">⭐</span>
          {rating} / 10
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;