import { useNavigate } from "react-router-dom";
import "../css/MovieCard.css";

function MovieCard({ movie, onFavouriteClick, isFavourite }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  const handleFavouriteClick = (e) => {
    e.stopPropagation(); // Prevent card click when clicking favourite button
    onFavouriteClick(movie);
  };

  return (
    <div className="movie-card" onClick={handleCardClick}>
      <div className="movie-poster">
        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
        <div className="movie-overlay">
          <button
            className={`favourite-btn ${isFavourite ? "active" : ""}`}
            onClick={handleFavouriteClick}
            aria-label="Add to favourites"
          >
            {isFavourite ? "💖" : "🤍"}
          </button>
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date}</p>
      </div>
    </div>
  );
}

export default MovieCard;
