// src/lib/tmdb.ts

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
export const TMDB_IMAGE_BASE_URL = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL;  
export const BASE_URL = process.env.NEXT_PUBLIC_TMDB_API_BASE_URL;
export const POSTER_SIZE = 'w342'; 

// 1. Définition des Types (Interfaces) pour TypeScript

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  vote_average: number;
  release_date: string;
} 

export interface MovieResponse {
  results: Movie[];
}

// 2. Fonction générique pour fetcher les données
async function fetchFromTMDB(endpoint: string) {
  if (!API_KEY) {
    throw new Error("La clé API TMDB n'est pas configurée dans .env.local");
  }
  if (!BASE_URL) {
    throw new Error("L'URL de base de l'API n'est pas configurée (TMDB_API_BASE_URL)");
  }

  // On ajoute language=fr-FR pour avoir les textes en français
  const url = `${BASE_URL}${endpoint}?api_key=${API_KEY}&language=fr-FR`;

  const response = await fetch(url, {
    // Next.js cache automatiquement les requêtes.
    // 'force-cache' = statique (rapide)
    // 'no-store' = dynamique (toujours à jour)
    // Pour les films populaires, on peut cacher un peu (ex: revalidate toutes les heures)
    next: { revalidate: 3600 } 
  });

  if (!response.ok) {
    throw new Error(`Erreur TMDB: ${response.statusText}`);
  }

  return response.json();
}

// 3. Nos fonctions exportées prêtes à l'emploi

// Récupérer les films populaires
export async function getPopularMovies(): Promise<Movie[]> {
  const data = await fetchFromTMDB('/movie/popular');
  return data.results;
}

// Récupérer les films les mieux notés (Top Rated)
export async function getTopRatedMovies(): Promise<Movie[]> {
  const data = await fetchFromTMDB('/movie/top_rated');
  return data.results;
}

// (Bonus) Récupérer les détails d'un film précis
export async function getMovieDetails(id: string): Promise<Movie> {
  return fetchFromTMDB(`/movie/${id}`);
}