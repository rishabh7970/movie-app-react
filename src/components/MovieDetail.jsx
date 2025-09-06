import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovieDetails } from "../services/api";
import "../css/MovieDetail.css";

function MovieDetail({ favourites, setFavourites }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        const movieData = await getMovieDetails(id);
        setMovie(movieData);
      } catch (err) {
        console.error("Error fetching movie details:", err);
        setError("Failed to load movie details");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchMovieDetails();
    }
  }, [id]);

  const addToFavourites = (movie) => {
    if (!favourites.find((fav) => fav.id === movie.id)) {
      setFavourites([...favourites, movie]);
    }
  };

  const removeFromFavourites = (movie) => {
    setFavourites(favourites.filter((fav) => fav.id !== movie.id));
  };

  const isFavourite = favourites.find((fav) => fav.id === movie?.id);

  const renderStars = (rating) => {
    // Convert 10-point scale to 5-point scale
    const ratingOutOf5 = (rating / 10) * 5;
    const fullStars = Math.floor(ratingOutOf5);
    const hasHalfStar = (ratingOutOf5 % 1) >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <div className="star-rating">
        {[...Array(fullStars)].map((_, i) => (
          <span key={i} className="star filled">★</span>
        ))}
        {hasHalfStar && <span className="star half">★</span>}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={i + fullStars + (hasHalfStar ? 1 : 0)} className="star empty">★</span>
        ))}
        <span className="rating-text">({ratingOutOf5.toFixed(1)}/5)</span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="movie-detail-container">
        <div className="loading">Loading movie details...</div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="movie-detail-container">
        <div className="error">
          <h2>Error</h2>
          <p>{error || "Movie not found"}</p>
          <button onClick={() => navigate("/")} className="back-button">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-detail-container">
      <button onClick={() => navigate("/")} className="back-button">
        ← Back to Movies
      </button>
      
      <div className="movie-detail">
        <div className="movie-poster-large">
          <img 
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
            alt={movie.title}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/500x750?text=No+Image';
            }}
          />
        </div>
        
        <div className="movie-info-detail">
          <h1 className="movie-title">{movie.title}</h1>
          
          <div className="movie-meta">
            <p className="release-date">
              <strong>Release Date:</strong> {new Date(movie.release_date).toLocaleDateString()}
            </p>
            <p className="runtime">
              <strong>Runtime:</strong> {movie.runtime} minutes
            </p>
            <p className="genres">
              <strong>Genres:</strong> {movie.genres?.map(genre => genre.name).join(", ")}
            </p>
          </div>

          <div className="rating-section">
            <h3>Rating</h3>
            {renderStars(movie.vote_average)}
            <p className="vote-count">({movie.vote_count} votes)</p>
          </div>

          <div className="overview-section">
            <h3>Overview</h3>
            <p className="movie-overview">{movie.overview}</p>
          </div>

          <div className="action-buttons">
            <button
              className={`favourite-btn-large ${isFavourite ? "active" : ""}`}
              onClick={() => isFavourite ? removeFromFavourites(movie) : addToFavourites(movie)}
            >
              {isFavourite ? "💖 Remove from Favourites" : "🤍 Add to Favourites"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
