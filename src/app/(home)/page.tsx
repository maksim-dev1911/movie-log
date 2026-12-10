import { MovieCard } from "@/features/movies/components/movie-card";
import { PopularMoviesGrid } from "@/features/movies/components/popular-movies-grid";
import { samplePopularMovies } from "@/features/movies/sample-popular-movies";

const Home = async () => {
  return (
    <PopularMoviesGrid>
      {samplePopularMovies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </PopularMoviesGrid>
  );
};

export default Home;
