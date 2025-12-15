// src/components/MovieGrid.tsx
import React from 'react';
import { Movie } from '@/lib/tmdb';
import MovieCard from './MovieCard';

// Définition des Props
interface MovieGridProps {
  movies: Movie[];
}

const MovieGrid: React.FC<MovieGridProps> = ({ movies }) => {
  return (
    // Grille Responsive (utilise des classes Tailwind pour le nombre de colonnes)
    <div className="grid gap-6 
                    grid-cols-2    /* 2 colonnes par défaut */
                    sm:grid-cols-3 /* 3 colonnes sur petit écran */
                    md:grid-cols-4 /* 4 colonnes sur moyen écran */
                    lg:grid-cols-5 /* 5 colonnes sur grand écran */
                    xl:grid-cols-6 /* 6 colonnes sur très grand écran */
                    ">
      
      {/* On mappe sur le tableau de films pour afficher chaque carte */}
      {movies.map((movie) => (
        // Utilisation du composant clé avec la donnée `movie`
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieGrid;