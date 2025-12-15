// src/app/movies/page.tsx
'use client'; 

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Movie, getTopRatedMovies } from '@/lib/tmdb'; 
import MovieGrid from '@/components/MovieGrid';
import Loader from '@/components/Loader'; 
import { HiSearch, HiStar } from 'react-icons/hi'; 

const MoviesPage: React.FC = () => {
  // 1. Définition des États
  const [movies, setMovies] = useState<Movie[]>([]);      // Tous les films bruts (Top Rated)
  const [loading, setLoading] = useState(true);            // État de chargement initial
  const [error, setError] = useState<string | null>(null); // État d'erreur
  const [searchTerm, setSearchTerm] = useState('');        // État de l'input de recherche par titre
  const [minRating, setMinRating] = useState(0);           // État du filtre par note

  // 2. Utilisation du useRef (Focus automatique)
  const searchInputRef = useRef<HTMLInputElement>(null);

  // 3. Data Fetching Côté Client avec useEffect
  useEffect(() => {
    // 3.1 Définition de la fonction de récupération
    const fetchMovies = async () => {
      try {
        setLoading(true);
        // On récupère les mieux notés pour avoir une base riche à filtrer
        const data = await getTopRatedMovies(); 
        setMovies(data);
        setError(null);
      } catch (err) {
        // Gérer les erreurs (critère du cahier des charges)
        console.error(err);
        setError("Erreur lors du chargement des films. Veuillez réessayer.");
      } finally {
        setLoading(false);
      }
    };
    
    // 3.2 Lancement de la fonction et focus
    fetchMovies();
    if (searchInputRef.current) {
      searchInputRef.current.focus(); // Focus automatique sur l'input (useRef)
    }
  }, []); 
  // 4. Optimisation : Filtrage des films avec useMemo
  const filteredMovies = useMemo(() => {
    // Si 'movies' ne change pas, ce bloc n'est pas rééxécuté, même si le composant render
    return movies.filter(movie => {
      // 4.1 Filtre par Titre
      const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
      
      // 4.2 Filtre par Note Minimum
      const matchesRating = movie.vote_average >= minRating;
      
      return matchesSearch && matchesRating;
    });
    // Liste des dépendances : useMemo ne se réévalue que si movies, searchTerm, ou minRating changent.
  }, [movies, searchTerm, minRating]);

  // 5. Structure du rendu (JSX)
  return (
    <div className="min-h-screen bg-background-dark py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Titre et description de la page */}
        <h1 className="text-5xl font-extrabold text-white mb-2">Catalogue CinéNova</h1>
        <p className="text-xl text-gray-400 mb-8">
          Découvrez tous nos films et utilisez les filtres ci-dessous.
        </p>

        {/* Barre de Recherche et Filtres */}
        <div className="bg-surface-dark p-6 rounded-xl shadow-inner mb-10 flex flex-wrap gap-6 items-center">
          
          {/* Input de Recherche (Titre) */}
          <div className="relative flex-grow min-w-[200px]">
            <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            <input
              ref={searchInputRef} // Attachement du useRef pour le focus
              type="text"
              placeholder="Rechercher un film par titre..."
              className="w-full py-3 pl-10 pr-4 bg-background-dark text-white rounded-lg border border-gray-700 focus:ring-accent focus:border-accent transition duration-200"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filtre par Note Minimum */}
          <div className="flex items-center space-x-3">
            <HiStar className="text-yellow-500 text-2xl" />
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="py-3 px-4 bg-background-dark text-white rounded-lg border border-gray-700 cursor-pointer focus:ring-accent focus:border-accent transition duration-200"
            >
              <option value={0}>Note Min.</option>
              <option value={8}>8+</option>
              <option value={7}>7+</option>
              <option value={6}>6+</option>
            </select>
          </div>
        </div>

        {/* Affichage des états : Chargement / Erreur / Résultat */}
        {loading && <Loader />} 
        {error && <p className="text-red-500 text-center text-xl my-10">{error}</p>}
        
        {!loading && !error && filteredMovies.length === 0 && (
          <p className="text-gray-400 text-center text-xl my-10">
            Aucun film trouvé correspondant à vos critères de recherche.
          </p>
        )}

        {/* Grille des films filtrés */}
        {!loading && !error && filteredMovies.length > 0 && (
          <MovieGrid movies={filteredMovies} />
        )}
        
      </div>
    </div>
  );
};

export default MoviesPage;