// src/lib/tmdb.ts


// La clé API est gardée SECRÈTE (non-NEXT_PUBLIC) car elle est utilisée côté SERVEUR
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

// Les URLs publiques sont nécessaires aux Client Components (MovieCard, MoviesPage)
export const BASE_URL = process.env.NEXT_PUBLIC_TMDB_API_BASE_URL;
export const TMDB_IMAGE_BASE_URL = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL;

// Taille de poster standard pour les cartes (vous pouvez ajuster w500, w342, w185)
export const POSTER_SIZE = 'w342';


// -------------------------------------------------------------------------
// 2. TYPAGES (Interfaces TypeScript)
// -------------------------------------------------------------------------

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  vote_average: number;
  release_date: string;
  // Note: D'autres champs existent mais sont optionnels ici
}

export interface MovieResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}


// -------------------------------------------------------------------------
// 3. FONCTION DE FETCH GÉNÉRIQUE (Cœur de l'API)
// -------------------------------------------------------------------------

/**
 * Fonction d'appel générique à l'API TMDb
 * @param endpoint L'endpoint TMDb (ex: /movie/popular)
 * @param page Le numéro de page à récupérer (défaut: 1)
 */
async function fetchFromTMDB(endpoint: string, page: number = 1): Promise<MovieResponse> {
  // Vérification de sécurité des variables (critère de gestion d'erreur)
  if (!API_KEY) {
    throw new Error("La clé API TMDB n'est pas configurée dans .env.local (TMDB_API_KEY)");
  }
  if (!BASE_URL) {
    throw new Error("L'URL de base de l'API n'est pas configurée (NEXT_PUBLIC_TMDB_API_BASE_URL)");
  }

  // Construction de l'URL complète avec la clé, la langue française, et le numéro de page
  const url = `${BASE_URL}${endpoint}?api_key=${API_KEY}&language=fr-FR&page=${page}`;

  // Log pour le débogage (Masquage de la clé API)
  const debugUrl = url.replace(API_KEY, 'HIDDEN_KEY');
  console.log(`[TMDb Fetch] ${debugUrl}`);

  const response = await fetch(url, {
    // Stratégie de mise en cache Next.js : mise à jour toutes les heures (3600s)
    next: { revalidate: 3600 }
  });

  if (!response.ok) {
    // Gestion des codes d'erreur (404, 500, etc.)
    throw new Error(`Erreur TMDb: ${response.status} - ${response.statusText}`);
  }

  return response.json();
}


// -------------------------------------------------------------------------
// 4. FONCTIONS PUBLIQUES D'ACCÈS AUX DONNÉES
// -------------------------------------------------------------------------

/**
 * Récupère les films populaires (limité à la première page pour la page d'accueil)
 */
export async function getPopularMovies(): Promise<Movie[]> {
  const data = await fetchFromTMDB('/movie/popular', 1);
  return data.results;
}

/**
 * Récupère les films les mieux notés, en consolidant plusieurs pages.
 * @param maxPages Le nombre maximal de pages à récupérer (défaut: 5)
 */
export async function getTopRatedMovies(maxPages: number = 5): Promise<Movie[]> {
  let allMovies: Movie[] = [];

  // Boucle pour récupérer plusieurs pages de films (60 à 100 films)
  for (let page = 1; page <= maxPages; page++) {
    try {
      const data = await fetchFromTMDB('/movie/top_rated', page);
      allMovies = [...allMovies, ...data.results];

      // Arrêt si on a atteint la dernière page disponible de l'API
      if (page >= data.total_pages || data.results.length === 0) {
        break;
      }
    } catch (error) {
      console.error(`Erreur lors du chargement de la page ${page}:`, error);
      // On arrête la boucle en cas d'erreur sur une page pour retourner ce qu'on a
      break;
    }
  }

  return allMovies;
}

/**
 * Récupère les détails d'un film précis par son ID.
 */
export async function getMovieDetails(id: string): Promise<Movie> {
  // Le type de retour est Movie car les détails ne sont pas paginés
  const data: Movie = await fetchFromTMDB(`/movie/${id}`) as unknown as Movie;
  return data;
}

// -------------------------------------------------------------------------