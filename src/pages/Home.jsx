import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import "../css/Home.css";
import { searchMovies, getPopularMovies } from "../services/api";

function Home({ favourites, setFavourites }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const moviesPerPage = 12;
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true)

  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies()
        setMovies(popularMovies)
      } catch (err) {
        console.log(err)
        setError("Failed to load movies...")
      }
      finally {
        setLoading(false)
      }
    }

    loadPopularMovies()
  }, [])


  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1); // reset to first page on search
  };

  const addToFavourites = (movie) => {
    if (!favourites.find((fav) => fav.id === movie.id)) {
      setFavourites([...favourites, movie]);
    }
  };

  const filteredMovies = movies
    .filter((movie) =>
      movie.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter((movie) => !favourites.find((fav) => fav.id === movie.id));

  const totalPages = Math.ceil(filteredMovies.length / moviesPerPage);
  const startIdx = (currentPage - 1) * moviesPerPage;
  const paginatedMovies = filteredMovies.slice(startIdx, startIdx + moviesPerPage);

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">Search</button>
      </form>

      <div className="movies-grid">
        {paginatedMovies.length > 0 ? (
          paginatedMovies.map((movie) => (
            <MovieCard
              movie={movie}
              key={movie.id}
              onFavouriteClick={addToFavourites}
              isFavourite={false}
            />
          ))
        ) : (
          <p className="no-results">No movies found.</p>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))} disabled={currentPage === 1}>Prev</button>
          <span>Page {currentPage} of {totalPages}</span>
          <button onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))} disabled={currentPage === totalPages}>Next</button>
        </div>
      )}
    </div>
  );
}

export default Home;
