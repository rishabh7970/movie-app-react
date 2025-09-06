import "./App.css";
import Favourites from "./pages/Favourites";
import Home from "./pages/Home";
import MovieDetail from "./components/MovieDetail";
import { Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import { useState } from "react";

function App() {
  const [favourites, setFavourites] = useState([]);

  return (
    <div>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={<Home favourites={favourites} setFavourites={setFavourites} />}
          />
          <Route
            path="/favourites"
            element={<Favourites favourites={favourites} setFavourites={setFavourites} />}
          />
          <Route
            path="/movie/:id"
            element={<MovieDetail favourites={favourites} setFavourites={setFavourites} />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
