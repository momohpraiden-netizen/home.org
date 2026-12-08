import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import img from "../images/momoh.jpg";
import "./home.css";
import Navbar from "../components/navbar.jsx";

const slides = [
  {
    title: "Find a house to rent, simply.",
    text: "Browse homes by location and price, or post your own house for rent in a few seconds.",
  },
  {
    title: "Search by location.",
    text: "Sort every listing by area so you can find a home close to work, school or family.",
  },
  {
    title: "Own a house for rent?",
    text: "Add your picture, price and location and your listing goes live straight away.",
  },
];

export default function Home() {

  
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const slide = slides[index];

  return (
    <div className="praiden">
      <Navbar />

      <main
        className="momoh"
        style={{ backgroundImage: `url(${img})` }}
      >
        <div className="hungry-day"></div>

        <div className="slide" key={index}>
          <h1>{slide.title}</h1>
          <p>{slide.text}</p>

          <Link to="/Signup" className="btn">
            Browse houses
          </Link>
        </div>
      </main>
    </div>
  );
}