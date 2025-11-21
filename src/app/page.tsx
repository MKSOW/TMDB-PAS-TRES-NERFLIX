// src/app/page.tsx
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <div className="min-h-screen bg-background-dark">
      {/* Section Hero en haut */}
      <Hero />
      
      {/* Espace pour les futures sections (Grille de films, etc.) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-white mb-6">À suivre : Section Films Populaires...</h2>
        <div className="h-96 border-2 border-dashed border-gray-700 rounded-lg flex items-center justify-center text-gray-500">
          La grille de films sera ici
        </div>
      </section>
    </div>
  );
}