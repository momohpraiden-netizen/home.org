
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Houses.css";

const sampleHouses = [
  {
    id: 1,
    name: "Luxury Modern Duplex",
    location: "Lekki, Lagos",
    price: "₦5,000,000",
    beds: 4,
    baths: 3,
    type: "Duplex",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
    ],
  },
  {
    id: 2,
    name: "Beautiful Family Apartment",
    location: "Ikeja, Lagos",
    price: "₦2,500,000",
    beds: 3,
    baths: 2,
    type: "Apartment",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900",
    ],
  },
  {
    id: 3,
    name: "Luxury Detached House",
    location: "Abuja",
    price: "₦6,000,000",
    beds: 5,
    baths: 4,
    type: "Detached House",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=900",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=900",
    ],
  },
  {
    id: 4,
    name: "Comfortable City Flat",
    location: "Yaba, Lagos",
    price: "₦1,800,000",
    beds: 2,
    baths: 2,
    type: "Flat",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
    ],
  },
  {
    id: 5,
    name: "Family Home",
    location: "Port Harcourt",
    price: "₦3,000,000",
    beds: 3,
    baths: 3,
    type: "Family Home",
    images: [
      "https://images.unsplash.com/photo-1600047509782-20d39509f26d?w=900",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900",
    ],
  },
  {
    id: 6,
    name: "Affordable Mini Flat",
    location: "Ajah, Lagos",
    price: "₦1,200,000",
    beds: 1,
    baths: 1,
    type: "Mini Flat",
    images: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=900",
    ],
  },
];

export default function Houses() {
  const [expandedHouse, setExpandedHouse] = useState(null);
  const [houses, setHouses] = useState(sampleHouses);

  // Owner contact password box
  const [ownerPasswordHouse, setOwnerPasswordHouse] = useState(null);
  const [adminPassword, setAdminPassword] = useState("");

  useEffect(() => {
    function loadHouses() {
      const savedHouses = JSON.parse(
        localStorage.getItem("myHouses") || "[]"
      );

      const sellerHouses = savedHouses.map((house) => ({
        id: `seller-${house.id}`,
        originalId: house.id,
        name: house.title,
        location: house.location,
        price: `₦${Number(house.price).toLocaleString()}`,
        beds: house.bedrooms,
        baths: house.bathrooms,
        description: house.description,
        type: "Seller Listing",
        images: house.pictures || [],
      }));

      setHouses([...sampleHouses, ...sellerHouses]);
    }

    loadHouses();

    window.addEventListener("storage", loadHouses);

    return () => {
      window.removeEventListener("storage", loadHouses);
    };
  }, []);

  function togglePictures(id) {
    setExpandedHouse(expandedHouse === id ? null : id);
    setOwnerPasswordHouse(null);
    setAdminPassword("");
  }

  function toggleOwnerPassword(id) {
    if (ownerPasswordHouse === id) {
      setOwnerPasswordHouse(null);
      setAdminPassword("");
    } else {
      setOwnerPasswordHouse(id);
      setAdminPassword("");
    }
  }

  function submitAdminPassword(e) {
    e.preventDefault();

    if (!adminPassword.trim()) {
      alert("Please enter your administrator password.");
      return;
    }

    alert(
      "The password box is ready, but password verification has not been connected to your backend yet. Do not enter your real password until we connect it."
    );

    setAdminPassword("");
  }

  function deleteHouse(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this house?"
    );

    if (!confirmDelete) return;

    const savedHouses = JSON.parse(
      localStorage.getItem("myHouses") || "[]"
    );

    const updatedHouses = savedHouses.filter(
      (house) => house.id !== id
    );

    localStorage.setItem(
      "myHouses",
      JSON.stringify(updatedHouses)
    );

    setHouses((previousHouses) =>
      previousHouses.filter(
        (house) => house.originalId !== id
      )
    );

    setExpandedHouse(null);
    setOwnerPasswordHouse(null);

    alert("House deleted successfully!");
  }

  return (
    <div className="houses-page">

      <nav className="houses-navbar">
        <Link to="/boy2" className="houses-logo">
          HOME.ORG🏠
        </Link>

        <div className="houses-nav-links">
          <Link to="/boy2">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/houses">Houses</Link>
          <Link to="/sellerregister">Become a Seller</Link>
        </div>
      </nav>

      <section className="houses-hero">
        <div className="houses-hero-overlay">
          <h1>Find Your Perfect Home</h1>
          <p>
            Discover comfortable and affordable houses across Nigeria.
          </p>

          <a href="#available-houses" className="houses-hero-button">
            Explore Houses
          </a>
        </div>
      </section>

      <section className="houses-content" id="available-houses">

        <div className="houses-heading">
          <div>
            <h2>Available Houses</h2>
            <p>Find a place you will love to call home.</p>
          </div>

          <span>{houses.length} Properties</span>
        </div>

        <div className="houses-grid">

          {houses.map((house) => (
            <div className="house-card" key={house.id}>

              <div className="house-image">
                {house.images?.[0] && (
                  <img
                    src={house.images[0]}
                    alt={house.name}
                  />
                )}

                <span className="house-type">
                  {house.type}
                </span>
              </div>

              <div className="house-info">

                <h3>{house.name}</h3>

                <p className="house-location">
                  📍 {house.location}
                </p>

                <div className="house-features">
                  <span>🛏 {house.beds} Bedrooms</span>
                  <span>🛁 {house.baths} Bathrooms</span>
                </div>

                <h3 className="house-price">
                  {house.price}
                  <small> / year</small>
                </h3>

                <button
                  className="view-house"
                  onClick={() => togglePictures(house.id)}
                >
                  {expandedHouse === house.id
                    ? "Hide Details ↑"
                    : "See House →"}
                </button>

                {expandedHouse === house.id && (
                  <div className="more-pictures">

                    {house.description && (
                      <div className="house-description">
                        <h4>About This House</h4>
                        <p>{house.description}</p>
                      </div>
                    )}

                    <h4>More Pictures of This House</h4>

                    <div className="picture-gallery">
                      {house.images.slice(1, 5).map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`${house.name} picture ${index + 2}`}
                        />
                      ))}
                    </div>

                    {/* PRIVATE OWNER CONTACT */}
                    <div className="owner-contact">
                      <h3>🔒 Owner's Contact</h3>

                      <p>
                        This contact is private and can only be
                        accessed by HOME.ORG administration.
                      </p>

                      <button
                        type="button"
                        className="owner-unlock-button"
                        onClick={() => toggleOwnerPassword(house.id)}
                      >
                        {ownerPasswordHouse === house.id
                          ? "Close Password"
                          : "🔐 Click to Unlock Owner's Contact"}
                      </button>

                      {ownerPasswordHouse === house.id && (
                        <form
                          className="owner-password-box"
                          onSubmit={submitAdminPassword}
                        >
                          <label>Administrator Password</label>

                          <input
                            type="password"
                            placeholder="Enter your admin password"
                            value={adminPassword}
                            onChange={(e) =>
                              setAdminPassword(e.target.value)
                            }
                            autoComplete="current-password"
                            required
                          />

                          <button
                            type="submit"
                            className="owner-unlock-button"
                          >
                            Unlock Owner's Contact
                          </button>

                          <p>
                            Password verification will be connected
                            securely to the backend.
                          </p>
                        </form>
                      )}
                    </div>

                    {/* PUBLIC HOME.ORG CONTACT */}
                    <div className="purchase-contact">
                      <h3>Contact HOME.ORG</h3>

                      <p>
                        Interested in this property? Contact HOME.ORG
                        and we will help you get in touch with the owner.
                      </p>

                      <a
                        href={`https://wa.me/2349065401566?text=${encodeURIComponent(
                          `Hello HOME.ORG, I am interested in ${house.name} located in ${house.location}, listed at ${house.price}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="purchase-whatsapp"
                      >
                        WhatsApp Us
                      </a>

                      <a
                        href="tel:08083166037"
                        className="purchase-call"
                      >
                        Call Us
                      </a>
                    </div>

                  </div>
                )}

                {house.type === "Seller Listing" && (
                  <button
                    className="delete-house-button"
                    onClick={() => deleteHouse(house.originalId)}
                  >
                    🗑 Delete House
                  </button>
                )}

              </div>
            </div>
          ))}

        </div>
      </section>

      <section className="houses-seller-section">
        <h2>Have a House to Rent?</h2>

        <p>
          Join HOME.ORG and let people discover your property.
        </p>

        <Link to="/sellerregister">
          Register as a Seller →
        </Link>
      </section>

    </div>
  );
}
