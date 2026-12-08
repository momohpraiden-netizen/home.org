
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./SellerRegister.css";

export default function SellerRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    sessionStorage.setItem(
      "sellerDetails",
      JSON.stringify(formData)
    );

    navigate("/tearm");
  }

  return (
    <div className="seller-register-page">
      <nav className="seller-navbar">
        <Link to="/boy2" className="seller-logo">
          HOME.ORG🏠
        </Link>

        <Link to="/houses" className="seller-back">
          Back to Houses
        </Link>
      </nav>

      <div className="seller-register-container">
        <div className="seller-register-info">
          <span>JOIN HOME.ORG</span>
          <h1>Become a Seller</h1>

          <p>
            Have a property to rent? Register with HOME.ORG
            and connect with people searching for their next home.
          </p>

          <div className="seller-benefits">
            <p>✓ Reach people looking for houses</p>
            <p>✓ Manage your property listings</p>
            <p>✓ Connect with potential tenants</p>
          </div>
        </div>

        <div className="seller-register-form">
          <h2>Seller Registration</h2>

          <p className="seller-form-description">
            Enter your details to get started.
          </p>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="e.g. 08012345678"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <label>Residential Address</label>
            <textarea
              name="address"
              placeholder="Enter your full address"
              value={formData.address}
              onChange={handleChange}
              required
            />
           <Link to="/Tearms" className="seller-bottom-button">
  Continue to →
</Link>
           
          </form>

          <p className="seller-login-text">
            Already registered? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
