
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./SellerDashboard.css";

export default function SellerDashboard() {
  const [seller, setSeller] = useState({
    fullName: "Seller",
    phone: "",
    address: "",
  });

  useEffect(() => {
    const savedSeller = sessionStorage.getItem("sellerDetails");

    if (savedSeller) {
      setSeller(JSON.parse(savedSeller));
    }
  }, []);

  return (
    <div className="seller-dashboard">

      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">
        <h2>HOME.ORG🏠</h2>

        <nav>
          <Link to="/seller-dashboard" className="dashboard-active">
            Dashboard
          </Link>

          <Link to="/my-houses">
            My Houses
          </Link>

          <Link to="/PostHouse">
            Post a House
          </Link>

          <Link to="/houses">
            View Houses
          </Link>

          <Link to="/">
            Logout
          </Link>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        <div className="dashboard-top">
          <div>
            <h1>Seller Dashboard</h1>
            <p>Manage your properties on HOME.ORG.</p>
          </div>

          <div className="seller-profile">
            <div className="seller-avatar">
              {seller.fullName?.charAt(0).toUpperCase() || "S"}
            </div>

            <span>{seller.fullName}</span>
          </div>
        </div>

        <section className="dashboard-welcome">
          <div>
            <h2>Welcome, {seller.fullName}!</h2>
            <p>
              Start posting your properties and find people
              looking for houses to rent.
            </p>

            <Link to="/PostHouse" className="dashboard-post-button">
              + Post a House
            </Link>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="dashboard-stats">

          <div className="dashboard-card">
            <h3>My Houses</h3>
            <h2>0</h2>
            <p>Your posted properties</p>
          </div>

          <div className="dashboard-card">
            <h3>Available Houses</h3>
            <h2>0</h2>
            <p>Properties available for rent</p>
          </div>

          <div className="dashboard-card">
            <h3>Account Status</h3>
            <h2>Active</h2>
            <p>Your seller account</p>
          </div>

        </section>

        {/* QUICK ACTIONS */}
        <section className="dashboard-actions">
          <h2>Quick Actions</h2>

          <div className="dashboard-action-list">

            <Link to="/PostHouse" className="dashboard-action">
              <span>🏠</span>
              <div>
                <h3>Post a House</h3>
                <p>Add a new property for rent.</p>
              </div>
              <strong>→</strong>
            </Link>

            <Link to="/my-houses" className="dashboard-action">
              <span>📋</span>
              <div>
                <h3>My Houses</h3>
                <p>View and manage your properties.</p>
              </div>
              <strong>→</strong>
            </Link>

            <Link to="/houses" className="dashboard-action">
              <span>🔍</span>
              <div>
                <h3>Browse Houses</h3>
                <p>See properties on HOME.ORG.</p>
              </div>
              <strong>→</strong>
            </Link>

          </div>
        </section>

        {/* SELLER INFORMATION */}
        <section className="dashboard-information">
          <h2>Seller Information</h2>

          <p><strong>Name:</strong> {seller.fullName}</p>
          <p><strong>Phone:</strong> {seller.phone || "Not provided"}</p>
          <p><strong>Address:</strong> {seller.address || "Not provided"}</p>
        </section>

      </main>
    </div>
  );
}
