// src/app/page.tsx
import Hero from "@/components/Hero";
import { getPopularMovies } from "@/lib/tmdb"; 

export default async function Home() {
  
  // On récupère les données CÔTÉ SERVEUR
  const movies = await getPopularMovies();
  
  // On log pour voir si ça marche (ça s'affichera dans ton TERMINAL VS Code, pas dans le navigateur)
  console.log("Films récupérés :", movies.length);
  console.log("Premier film :", movies[0].title);

  return (
    <div className="min-h-screen bg-background-dark">
      <Hero />
      
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-white mb-6">Films Populaires</h2>
        
        {/* Affichage temporaire pour tester */}
        <div className="text-white">
          {movies.length > 0 ? (
            <p>Connexion réussie ! Nous avons trouvé {movies.length} films. Le premier est : <span className="text-accent font-bold">{movies[0].title}</span></p>
          ) : (
            <p>Aucun film trouvé...</p>
          )}
        </div>
      </section>
    </div>
  );
}