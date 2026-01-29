import "../css/MovieCard.css";
import { useMovieContext } from "../contexts/MovieContext";

const DEFAULT_POSTER = "https://via.placeholder.com/500x750/333333/ffffff?text=No+Poster";

function MovieCard({ movie }) {
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
  
  if (!movie || movie.id == null) {
    return null;
  }
  
  const favorite = isFavorite(movie.id);

  function onFavoriteClick(e) {
    e.preventDefault();
    if (favorite) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
  }

  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : DEFAULT_POSTER;

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img 
          src={posterUrl} 
          alt={movie.title || "Movie poster"}
          onError={(e) => {
            e.target.src = DEFAULT_POSTER;
          }}
        />
        <div className="movie-overlay">
          <button 
            className={`favorite-btn ${favorite ? "active" : ""}`} 
            onClick={onFavoriteClick}
            aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
          >
            ♥
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title || "Untitled"}</h3>
        {movie.release_date && (
          <p>{movie.release_date.split("-")[0]}</p>
        )}
        {movie.vote_average && (
          <p>⭐ {movie.vote_average.toFixed(1)}</p>
        )}
      </div>
    </div>
  );
}

export default MovieCard;