import clsx from "clsx";
import styles from "./MovieCard.module.css";
import { useMovieContext } from "../../contexts/MovieContext.jsx";

function MovieCard({ movie }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
  const favorite = isFavorite(movie.id);

  function handleOnClick(e) {
    e.preventDefault();
    if (favorite) removeFromFavorites(movie.id);
    else addToFavorites(movie);
  }

  return (
    <div className={clsx(styles.movieCard)}>
      <div className={clsx(styles.moviePoster)}>
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />
        <div className={clsx(styles.movieOverlay)}>
          <button
            className={clsx(styles.favoritesBtn, {
              [styles.active]: isFavorite(movie.id),
            })}
            onClick={handleOnClick}
          >
            ♥
          </button>
        </div>
      </div>

      <div className={clsx(styles.movieInfo)}>
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.split("-")[0]}</p>
      </div>
    </div>
  );
}

export default MovieCard;
