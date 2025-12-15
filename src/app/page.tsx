// src/app/page.tsx
import Hero from "@/components/Hero";
import MovieGrid from "@/components/MovieGrid"; // Import de la grille
import { getPopularMovies } from "@/lib/tmdb"; 

export default async function Home() {
  
  // 1. Récupération des films populaires (côté serveur)
  const popularMovies = await getPopularMovies();

  return (
    <div className="min-h-screen bg-background-dark">
      <Hero />
      
      {/* Section 3 : Films Populaires (comme dans le cahier des charges) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-white mb-8 border-l-4 border-accent pl-4">
          🍿 Films Populaires
        </h2>
        
        {/* 2. Affichage de la grille */}
        <MovieGrid movies={popularMovies} />
        
      </section>

      {/* TODO: Ajouter ici la Section 2 (3 cartes Arguments) et la Section 4 (CTA Final) */}
      
    </div>
  );
}