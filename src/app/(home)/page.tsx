import { MovieCard } from "@/features/movies/components/movie-card";
import { PopularMoviesGrid } from "@/features/movies/components/popular-movies-grid";
import { getPopularMovies } from "@/features/movies/movies.service";

const Home = async () => {
  const movies = await getPopularMovies();

  return (
    <PopularMoviesGrid>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </PopularMoviesGrid>
  );
};

export default Home;
