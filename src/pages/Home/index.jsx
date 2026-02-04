import { useState, useEffect } from "react";
import clsx from "clsx";
import { getPopularMovies, searchMovies } from "../../services/api.js";
import styles from "./Home.module.css";
import MovieCard from "../../components/MovieCard";

function Home() {
  const [input, setInput] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (error) {
        console.log(error);
        setError("Failed to load movies...");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();
  }, []);

  async function handleSearch(e) {
    e.preventDefault();
    if (!input.trim()) return;
    if (loading) return;
    setLoading(true);

    try {
      const searchResult = await searchMovies(input);
      setMovies(searchResult);
      setError(null);
    } catch (error) {
      console.log(error);
      setError("Failed to search movies...");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={clsx(styles.home)}>
      <form onSubmit={handleSearch} className={clsx(styles.searchForm)}>
        <input
          type="text"
          placeholder="Search for movies..."
          className={clsx(styles.searchInput)}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className={clsx(styles.searchBtn)}>
          Search
        </button>
      </form>

      {error && <div className={clsx(styles.errorMessage)}>{error}</div>}

      {loading ? (
        <div className={clsx(styles.loading)}>Loading...</div>
      ) : (
        <div className={clsx(styles.moviesGrid)}>
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
