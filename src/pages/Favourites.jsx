import { useNavigate } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import "../css/Favourites.css";

function Favourites({ favourites, setFavourites }) {
  const navigate = useNavigate();
  
  const removeFromFavourites = (movie) => {
    const updatedFavourites = favourites.filter(fav => fav.id !== movie.id);
    setFavourites(updatedFavourites);
  };

  return (
    <div className="favourites-page">
      {favourites.length === 0 ? (
        <div className="favourites-empty">
          <h2>No Favourites Yet</h2>
          <p>Start adding movies to your favourites and they will appear here!</p>
        </div>
      ) : (
        <>
          <h2>Your Favourite Movies</h2>
          <div className="favourites-grid">
            {favourites.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onFavouriteClick={removeFromFavourites}
                isFavourite={true}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Favourites;
