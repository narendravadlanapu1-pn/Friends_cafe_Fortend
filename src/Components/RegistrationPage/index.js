import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./index.css";

function RegistrationPage() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {

    e.preventDefault();

    setError("");

    // validation
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError("Please fill all fields");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {

      const response = await fetch("https://friends-cafe-backend-1.onrender.com/register", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          name,
          email,
          password
        })

      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message);
        return;
      }

      navigate("/login");

    } catch (e) {

      setError("Server Error");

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

          <span className="auth-card__icon">🫖</span>

          <h2 className="auth-card__heading">
            Create Account
          </h2>

          <p className="auth-card__tagline">
            Register your new account
          </p>

        </div>

        {error && (
          <div className="auth-error">
            ⚠ {error}
          </div>
        )}

        <form className="auth-form" onSubmit={handleRegister}>

          <div className="auth-field">

            <label className="auth-label">
              Name
            </label>

            <input
              type="text"
              className="auth-input"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

          </div>

          <div className="auth-field">

            <label className="auth-label">
              Email
            </label>

            <input
              type="email"
              className="auth-input"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          </div>

          <div className="auth-field">

            <label className="auth-label">
              Password
            </label>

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

            {loading ? "Loading..." : "Register"}

          </button>

        </form>

        <p className="auth-card__switch">

          Already have an account?{" "}

          <Link to="/login">
            Login
          </Link>

        </p>

      </div>

    </div>

  );

}

export default RegistrationPage;