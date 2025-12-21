// src/app/movies/[id]/page.tsx
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getMovieDetails, TMDB_IMAGE_BASE_URL, POSTER_SIZE } from '@/lib/tmdb';
import { HiStar, HiCalendar, HiClock } from 'react-icons/hi'; // Pour les icônes

// Définition du Type des Props pour la page dynamique
interface MovieDetailPageProps {
  params: {
    id: string; // L'ID du film capturé par la route
  };
}

// C'est un Server Component, donc on peut faire 'async'
export default async function MovieDetailPage({ params }: MovieDetailPageProps) {
  const { id } = params;

  // 1. Récupération des données du film
  let movie;
  try {
    movie = await getMovieDetails(id);
  } catch (error) {
    // Si l'ID n'est pas trouvé (404 de l'API), on affiche la page 404 de Next.js
    notFound(); 
  }

  // 2. Préparation des URLs
  const backdropUrl = movie.backdrop_path ? `${TMDB_IMAGE_BASE_URL}original${movie.backdrop_path}` : null;
  const posterUrl = movie.poster_path ? `${TMDB_IMAGE_BASE_URL}${POSTER_SIZE}${movie.poster_path}` : '/placeholder-poster.jpg';
  
  // 3. Formattage simple des données
  const releaseYear = movie.release_date ? movie.release_date.substring(0, 4) : 'N/A';

  // Si vous voulez aussi l'équipe de production (optionnel)
  // const cast = await getMovieCredits(id);

  return (
    <div className="bg-background-dark min-h-screen">
      {/* --- SECTION 1 : HERO / BANNER --- */}
      <div className="relative h-[60vh] md:h-[80vh] w-full">
        {/* Image de fond (Backdrop) */}
        {backdropUrl && (
          <Image
            src={backdropUrl}
            alt={`Bannière de ${movie.title}`}
            fill
            className="object-cover opacity-30" // Légèrement transparente pour le fond sombre
            priority 
          />
        )}
        
        {/* Overlay pour assombrir et rendre le texte lisible */}
        <div className="absolute inset-0 bg-background-dark/80 bg-gradient-to-t from-background-dark/90 to-transparent"></div>

        {/* CONTENU PRINCIPAL (Centré) */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-end pb-16">
          <div className="flex flex-col md:flex-row items-end gap-8 w-full">
            
            {/* Poster sur grand écran (Cache sur mobile) */}
            <div className="hidden md:block flex-shrink-0 w-48 h-72 rounded-lg shadow-2xl overflow-hidden border border-white/10">
              <Image 
                src={posterUrl} 
                alt={`Affiche de ${movie.title}`} 
                width={200} 
                height={300} 
                className="object-cover"
              />
            </div>

            {/* Informations principales */}
            <div className="text-white">
              <h1 className="text-4xl md:text-6xl font-extrabold mb-3 leading-tight">
                {movie.title}
              </h1>
              
              {/* Métadonnées */}
              <div className="flex items-center space-x-6 text-lg text-gray-300 font-semibold mb-6">
                <span className="flex items-center text-yellow-400">
                  <HiStar className="mr-1" />
                  {movie.vote_average.toFixed(1)} / 10
                </span>
                
                <span className="flex items-center">
                  <HiCalendar className="mr-1" />
                  {releaseYear}
                </span>
                
                {/* Durée du film (non fournie par getMovieDetails simple, à implémenter plus tard) */}
                <span className="flex items-center text-gray-500">
                  <HiClock className="mr-1" />
                  N/A min
                </span>
              </div>

              {/* Bouton CTA */}
              <button className="px-6 py-3 bg-accent text-white font-semibold rounded-lg shadow-lg hover:bg-red-700 transition">
                ▶ Regarder Maintenant
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* --- SECTION 2 : SYNOPSIS --- */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-white mb-4 border-l-4 border-accent pl-4">Synopsis</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-10">
          {movie.overview || "Résumé non disponible."}
        </p>

        {/* --- Section Cast (Pour l'instant un placeholder simple) --- */}
        <h2 className="text-3xl font-bold text-white mb-4 border-l-4 border-accent pl-4">Distribution</h2>
        <div className="text-gray-500 italic">
          (Cette section nécessiterait un appel API supplémentaire (credits) pour afficher le casting.)
        </div>
        
        {/* Retour au catalogue */}
        <div className="mt-12 text-center">
          <a href="/movies" className="text-accent hover:text-red-500 transition font-semibold text-lg">
            ← Retourner au Catalogue
          </a>
        </div>
      </section>
    </div>
  );
}