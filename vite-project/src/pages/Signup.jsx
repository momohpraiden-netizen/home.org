

import { useState } from "react";
import img from "../images/momoh2.jpg";
import "./Signup.css";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSignup(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!name.trim() || !email.trim() || !password) {
      alert("Please fill in all fields.");
      return;
    }

    setLoading(true);

    // Send the details to AuthContext
    signup(name.trim(), email.trim(), password);

    // Move to the homepage
    navigate("/boy2");
  }

  return (
    <div className="signup-momoh">
      <div className="signup-prosper">
        <img src={img} alt="Welcome" />
      </div>

      <form
        className="signup-boy"
        onSubmit={handleSignup}
        autoComplete="off"
      >
        <h2>Create Account</h2>
        <p>Sign up to get started</p>

        <input
          type="text"
          name="new-user-name"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="off"
          required
        />

        <input
          type="email"
          name="new-user-email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="off"
          required
        />

        <input
          type="password"
          name="new-user-password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          required
        />

        <input
          type="password"
          name="confirm-new-password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          autoComplete="new-password"
          required
        />

        <button
          type="submit"
          className="signup-hungry"
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>

        <p className="login-text">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </form>
    </div>
  );
}

