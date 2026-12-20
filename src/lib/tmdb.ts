import "server-only";

export const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_TOKEN = process.env.TMDB_API_TOKEN;

export interface TmdbMovieRaw {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
}

export interface TmdbPopularResponse {
  page: number;
  results: TmdbMovieRaw[];
  total_pages: number;
  total_results: number;
}

export async function fetchTmdb<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${TMDB_BASE_URL}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${TMDB_TOKEN}`,
      accept: "application/json",
    },
  });

  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function fetchPopularMovies(
  page = 1,
): Promise<TmdbPopularResponse> {
  return fetchTmdb<TmdbPopularResponse>(`/movie/popular?page=${page}`);
}
