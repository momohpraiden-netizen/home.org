
import "./about.css";
import { Link } from "react-router-dom";
import img from "../images/home.jpg";

export default function about() {
  return (
    <div className="about-page">

      <nav className="about-navbar">
        <h2>home.org</h2>

        <div>
          <Link to="/boy2">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/houses">Houses</Link>
        </div>
      </nav>

      <section className="about-hero">
        <img src={img} alt="Beautiful house" />

        <div className="about-overlay">
          <h1>About Us</h1>
          <p>Making your dream home a reality.</p>
        </div>
      </section>

      <section className="about-content">
        <h2>Who We Are</h2>

        <p>
          Welcome to Home.org. We help people find beautiful,
          comfortable, and affordable houses. Our goal is to make
          finding your perfect home easy and enjoyable.
        </p>

        <h2>Our Mission</h2>

        <p>
          Our mission is to provide quality homes and excellent
          services while helping everyone find a place they can
          proudly call home.
        </p>

        <Link to="/houses" className="about-btn">
          Explore Houses
        </Link>
      </section>

    </div>
  );
}
