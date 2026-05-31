import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./index.css";

function AdminLogin() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError]       = useState("");

    const navigate = useNavigate();

    // ── Handle Login ──
    const handleLogin = async () => {

        if (!username || !password) {
            setError("Please fill all fields");
            return;
        }

        try {

            const res = await fetch(
                "https://friends-cafe-backend.onrender.com/admin/login",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username, password }),
                }
            );

            const data = await res.json();

            if (res.ok) {

                // Save admin token
                localStorage.setItem("adminToken", data.token);

                // Go to orders page
                navigate("/admin/orders");

            } else {

                setError(data.message || "Invalid credentials");

            }

        } catch (err) {

            setError("Server error. Please try again!");

        }

    };

    return (

        <div className="al-wrapper">

            <div className="al-card">

                <span className="al-icon">☕</span>

                <h2 className="al-title">Friends Cafe</h2>

                <p className="al-sub">Admin Login</p>

                {error && (
                    <p className="al-error">{error}</p>
                )}

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="al-input"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                    className="al-input"
                />

                <button
                    className="al-btn"
                    onClick={handleLogin}
                >
                    Login
                </button>

            </div>

        </div>

    );

}

export default AdminLogin;