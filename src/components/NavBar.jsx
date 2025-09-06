import { Link } from "react-router-dom";
import { FaHome, FaHeart, FaSun, FaMoon } from "react-icons/fa";
import { useState, useEffect } from "react";
import "../css/NavBar.css";

function NavBar() {
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("theme") === "dark";
    });

    useEffect(() => {
        document.body.className = darkMode ? "dark-theme" : "light-theme";
        localStorage.setItem("theme", darkMode ? "dark" : "light");
    }, [darkMode]);

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/">🎬 Movie App</Link>
            </div>
            <div className="navbar-links">
                <Link to="/" className="nav-link"><FaHome /> Home</Link>
                <Link to="/favourites" className="nav-link"><FaHeart /> Favourites</Link>
                <button className="theme-toggle" onClick={() => setDarkMode(prev => !prev)}>
                    {darkMode ? <FaSun /> : <FaMoon />}
                </button>
            </div>
        </nav>
    );
}

export default NavBar;
