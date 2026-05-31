import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./index.css";

function LoginPage() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {

    e.preventDefault();
    setError("");

    // validation
    if (!email.trim() || !password.trim()) {
      setError("Please fill all fields");
      return;
    }

    setLoading(true);

    try {

      const response = await fetch("https://friends-cafe-backend-1.onrender.com/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      console.log("Response status:", response.status);
      console.log("Response data:", data);

      if (!response.ok) {
        setError(data.message || "Login failed");
        return;
      }

      // ✅ Check token exists before storing
      if (!data.token) {
        setError("No token received from server");
        return;
      }

      // ✅ Store token and user
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // ✅ Navigate after storing
      navigate("/", { replace: true });

    } catch (err) {

      console.error("Login error:", err);
      setError("Cannot connect to server. Is it running on port 5000?");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="auth-page">

      <div className="auth-blob auth-blob--1"></div>
      <div className="auth-blob auth-blob--2"></div>

      <div className="auth-card">

        <div className="auth-card__top">
          <span className="auth-card__icon">☕</span>
          <h2 className="auth-card__heading">Welcome Back</h2>
          <p className="auth-card__tagline">Sign in to your account</p>
        </div>

        {error && (
          <div className="auth-error">
            ⚠ {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleLogin}>

          <div className="auth-field">
            <label className="auth-label">Email</label>
            <input
              type="email"
              className="auth-input"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="auth-field">
            <label className="auth-label">Password</label>
            <input
              type="password"
              className="auth-input"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading ? "Loading..." : "Login"}
          </button>

        </form>

        <p className="auth-card__switch">
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>

      </div>

    </div>

  );

}

export default LoginPage;