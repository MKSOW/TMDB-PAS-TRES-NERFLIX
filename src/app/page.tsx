// src/app/page.tsx
import Hero from "@/components/Hero";
import MovieGrid from "@/components/MovieGrid";
import ArgumentCard from "@/components/ArgumentCard"; 
import FinalCTA from "@/components/FinalCTA"; 
import { getPopularMovies } from "@/lib/tmdb"; 

export default async function Home() {
  const popularMovies = await getPopularMovies();

  // Les données de la section Arguments
  const argumentsData = [
    { 
      icon: "⚡", 
      title: "Vitesse Fulgurante", 
      description: "Grâce à Next.js et la mise en cache, l'interface est instantanée." 
    },
    { 
      icon: "📚", 
      title: "Catalogue Abondant", 
      description: "Accès aux 800,000+ titres de l'API TMDb." 
    },
    { 
      icon: "🖼️", 
      title: "Interface Immersive", 
      description: "Un design épuré, mode sombre, optimisé pour tous les écrans." 
    },
  ];

  return (
    <div className="min-h-screen bg-background-dark">
      <Hero />
      
      {/* SECTION 2: Pourquoi CinéNova ? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-extrabold text-white mb-12 text-center">
          Pourquoi <span className="text-accent">PasTrèsNetflix</span> ?
        </h2>
        
        {/* Grille des 3 arguments */}
        <div className="grid gap-8 md:grid-cols-3">
          {argumentsData.map((arg, index) => (
            <ArgumentCard key={index} {...arg} />
          ))}
        </div>
      </section>

      {/* SECTION 3: Films Populaires (Déjà codée) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-white mb-8 border-l-4 border-accent pl-4">
          🍿 Films Populaires
        </h2>
        <MovieGrid movies={popularMovies} />
      </section>
      
      <FinalCTA />
    </div>
  );
}