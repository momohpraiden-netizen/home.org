
import "./boy2.css";
import { Link, useNavigate } from "react-router-dom";
import homeImage from "../images/home.jpg";
import { useAuth } from "../context/AuthContext.jsx";

export default function Boy2() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="home-page">
      <nav className="navbar">
        <h2 className="logo">HOME.ORG🏠</h2>

        <div className="nav-links">
          <Link to="/boy2">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/houses">Houses</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {user ? (
          <div className="profile-area">
            <div className="profile-details">
              <strong>{user.name}</strong>
              <small>{user.email}</small>
            </div>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className="nav-btn">
            Login
          </Link>
        )}
      </nav>

      <section className="hero">
        <img
          src={homeImage}
          alt="Beautiful modern house"
          className="hero-image"
        />

        <div className="overlay"></div>

        <div className="hero-content">
          <p className="welcome-name">
            {user ? `Welcome, ${user.name}! 👋` : "Welcome to HOME.ORG!"}
          </p>

          <h1>
            Find Your <br />
            <span>Perfect Home</span>
          </h1>

          <div className="hero-buttons">
            <Link to="/houses" className="explore-btn">
              Explore Houses →
            </Link>

            <Link to="/about" className="learn-btn">
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
