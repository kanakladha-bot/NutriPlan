import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import "../styles/Navbar.css";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" onClick={() => setMenuOpen(false)}>
          <span className="navbar__mark">◆</span> NutriPlan
        </Link>

        <button
          className="navbar__hamburger"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`navbar__links ${menuOpen ? "open" : ""}`}>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
              <Link to="/diet-plan" onClick={() => setMenuOpen(false)}>Diet Plan</Link>
              <Link to="/weekly-plan" onClick={() => setMenuOpen(false)}>Weekly Plan</Link>
              <Link to="/foods" onClick={() => setMenuOpen(false)}>Food Library</Link>
              <Link to="/progress" onClick={() => setMenuOpen(false)}>Progress</Link>
              <Link to="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>
              <button className="navbar__theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode" title="Toggle dark mode">
                {theme === "light" ? "🌙" : "☀️"}
              </button>
              <button className="btn btn-secondary navbar__logout" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <button className="navbar__theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode" title="Toggle dark mode">
                {theme === "light" ? "🌙" : "☀️"}
              </button>
              <Link to="/login" onClick={() => setMenuOpen(false)}>Log in</Link>
              <Link to="/register" className="btn btn-primary" onClick={() => setMenuOpen(false)}>
                Get started
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
