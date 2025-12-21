// src/lib/tmdb.ts


const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;


export const BASE_URL = process.env.NEXT_PUBLIC_TMDB_API_BASE_URL;
export const TMDB_IMAGE_BASE_URL = process.env.NEXT_PUBLIC_TMDB_IMAGE_BASE_URL;

export const POSTER_SIZE = 'w342';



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
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}



/**
 * Fonction d'appel générique à l'API TMDb
 * @param endpoint L'endpoint TMDb (ex: /movie/popular)
 * @param page Le numéro de page à récupérer (défaut: 1)
 */
async function fetchFromTMDB(endpoint: string, page: number = 1): Promise<MovieResponse> {

  if (!API_KEY) {
    throw new Error("La clé API TMDB n'est pas configurée dans .env.local (TMDB_API_KEY)");
  }
  if (!BASE_URL) {
    throw new Error("L'URL de base de l'API n'est pas configurée (NEXT_PUBLIC_TMDB_API_BASE_URL)");
  }

  const url = `${BASE_URL}${endpoint}?api_key=${API_KEY}&language=fr-FR&page=${page}`;

  const response = await fetch(url, {
    next: { revalidate: 3600 }
  });

  if (!response.ok) {
    // Gestion des codes d'erreur
    throw new Error(`Erreur TMDb: ${response.status} - ${response.statusText}`);
  }

  return response.json();
}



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

  for (let page = 1; page <= maxPages; page++) {
    try {
      const data = await fetchFromTMDB('/movie/top_rated', page);
      allMovies = [...allMovies, ...data.results];

      if (page >= data.total_pages || data.results.length === 0) {
        break;
      }
    } catch (error) {
      console.error(`Erreur lors du chargement de la page ${page}:`, error);
      break;
    }
  }

  return allMovies;
}

/**
 * Récupère les détails d'un film précis par son ID.
 */
export async function getMovieDetails(id: string): Promise<Movie> {
  const data: Movie = await fetchFromTMDB(`/movie/${id}`) as unknown as Movie;
  return data;
}

