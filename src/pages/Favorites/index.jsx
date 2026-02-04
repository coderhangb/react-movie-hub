import clsx from "clsx";
import styles from "./Favorite.module.css";
import { useMovieContext } from "../../contexts/MovieContext.jsx";
import MovieCard from "../../components/MovieCard";

function Favorites() {
  const { favorites } = useMovieContext();

  if (favorites.length) {
    return (
      <div className={clsx(styles.favorites)}>
        <h2>Your Favorites</h2>
        <div className={clsx(styles.moviesGrid)}>
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={clsx(styles.favoritesEmpty)}>
      <h2>No Favorite Movies Yet</h2>
      <p>Start adding movies to favorites and they will appear here!</p>
    </div>
  );
}

export default Favorites;
