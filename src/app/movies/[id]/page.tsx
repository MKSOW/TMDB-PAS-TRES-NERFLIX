// src/app/movies/[id]/page.tsx
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getMovieDetails, TMDB_IMAGE_BASE_URL, POSTER_SIZE } from '@/lib/tmdb';
import { HiStar, HiCalendar, HiClock } from 'react-icons/hi'; // Pour les icônes
import BackButton from '@/components/BackButton';


interface MovieDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}


export default async function MovieDetailPage({ params }: MovieDetailPageProps) {
  const { id } = await params;


  let movie;
  try {
    movie = await getMovieDetails(id);
  } catch (error) {

    notFound();
  }


  const backdropUrl = movie.backdrop_path ? `${TMDB_IMAGE_BASE_URL}original${movie.backdrop_path}` : null;
  const posterUrl = movie.poster_path ? `${TMDB_IMAGE_BASE_URL}${POSTER_SIZE}${movie.poster_path}` : '/placeholder-poster.jpg';


  const releaseYear = movie.release_date ? movie.release_date.substring(0, 4) : 'N/A';



  return (
    <div className="bg-background-dark min-h-screen">
      <div className="relative h-[60vh] md:h-[80vh] w-full">
        {backdropUrl && (
          <Image
            src={backdropUrl}
            alt={`Bannière de ${movie.title}`}
            fill
            className="object-cover opacity-30"
            priority
          />
        )}

        <div className="absolute inset-0 bg-background-dark/80 bg-gradient-to-t from-background-dark/90 to-transparent"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-end pb-16">
          <div className="flex flex-col md:flex-row items-end gap-8 w-full">

            <div className="hidden md:block flex-shrink-0 w-48 h-72 rounded-lg shadow-2xl overflow-hidden border border-white/10">
              <Image
                src={posterUrl}
                alt={`Affiche de ${movie.title}`}
                width={200}
                height={300}
                className="object-cover"
              />
            </div>

            <div className="text-white">
              <h1 className="text-4xl md:text-6xl font-extrabold mb-3 leading-tight">
                {movie.title}
              </h1>

              <div className="flex items-center space-x-6 text-lg text-gray-300 font-semibold mb-6">
                <span className="flex items-center text-yellow-400">
                  <HiStar className="mr-1" />
                  {movie.vote_average.toFixed(1)} / 10
                </span>

                <span className="flex items-center">
                  <HiCalendar className="mr-1" />
                  {releaseYear}
                </span>

                <span className="flex items-center text-gray-500">
                  <HiClock className="mr-1" />
                  N/A min
                </span>
              </div>

              <button className="px-6 py-3 bg-accent text-white font-semibold rounded-lg shadow-lg hover:bg-red-700 transition">
                ▶ Regarder Maintenant
              </button>
            </div>
          </div>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-white mb-4 border-l-4 border-accent pl-4">Synopsis</h2>
        <p className="text-lg text-gray-300 leading-relaxed mb-10">
          {movie.overview || "Résumé non disponible."}
        </p>

        <h2 className="text-3xl font-bold text-white mb-4 border-l-4 border-accent pl-4">Distribution</h2>
        <div className="text-gray-500 italic">
          (Cette section nécessiterait un appel API supplémentaire (credits) pour afficher le casting.)
        </div>

        <div className="mt-12 text-center">
          <BackButton />
        </div>
      </section>
    </div>
  );
}