
import { useState } from "react";
import img from "../images/momoh2.jpg";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleLogin(e) {
    e.preventDefault();

    if (!email.trim() || !password) {
      alert("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const success = login(email.trim(), password);

      if (success) {
        setEmail("");
        setPassword("");
        setShowPassword(false);
        navigate("/boy2");
      } else {
        alert(
          "Account not found or password is incorrect. Please sign up first."
        );
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-momoh">
      <div className="login-prosper">
        <img src={img} alt="Welcome Home" />
      </div>

      <form
        className="login-boy"
        onSubmit={handleLogin}
        autoComplete="off"
      >
        <h2>Welcome Back!</h2>
        <p>Login to continue your journey</p>

        <input
          type="email"
          name="login-email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="off"
          required
        />

        <div className="login-password">
          <input
            type={showPassword ? "text" : "password"}
            name="login-password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
        />

          <button
            type="button"
            className="login-eye"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div className="login-options">
          <label>
            <input type="checkbox" />
            Remember me
          </label>

          <Link to="/forgot-password">Forgot Password?</Link>
        </div>

        <button
          type="submit"
          className="login-hungry"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="login-signup">
          Don't have an account?
          <Link to="/signup"> Sign Up</Link>
        </p>
      </form>
    </div>
  );
}
