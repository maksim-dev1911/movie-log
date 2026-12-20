import { fetchPopularMovies, TMDB_IMAGE_BASE_URL } from "@/lib/tmdb";

export interface Movie {
  id: number;
  title: string;
  posterUrl: string | null;
  releaseDate?: string | null;
}

export async function getPopularMovies(): Promise<Movie[]> {
  const data = await fetchPopularMovies();

  return data.results.map((movie) => {
    const parsedYear = movie.release_date
      ? Number.parseInt(movie.release_date.slice(0, 4), 10)
      : NaN;

    return {
      id: movie.id,
      title: movie.title,
      posterUrl: movie.poster_path
        ? `${TMDB_IMAGE_BASE_URL}${movie.poster_path}`
        : null,
      releaseYear: Number.isNaN(parsedYear) ? null : parsedYear,
    };
  });
}
