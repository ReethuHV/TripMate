
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ email, password })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Login failed");
                return;
            }

            sessionStorage.setItem("token", data.token);
            sessionStorage.setItem("user", JSON.stringify(data.user));

            alert("Login successful! Welcome to TripMate.");
            navigate("/dashboard");

        } catch (error) {
            alert("Unable to connect to the server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-visual">
                <div className="auth-visual-content">
                    <Link to="/" className="auth-visual-logo">
                        ✈ TripMate
                    </Link>

                    <div>
                        <h1>Your journey<br />starts here.</h1>
                        <p>
                            Discover new places, plan amazing trips
                            and make memories that last forever.
                        </p>
                    </div>

                    <span className="auth-visual-footer">
                        Explore more. Worry less.
                    </span>
                </div>
            </div>

            <div className="auth-form-panel">
                <div className="auth-card">

                    <Link to="/" className="auth-logo">
                        ✈ Trip<span>Mate</span>
                    </Link>

                    <h2>Welcome Back!</h2>
                    <p className="auth-subtitle">
                        Login to continue your travel journey.
                    </p>

                    <form onSubmit={handleLogin}>

                        <div className="auth-field">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label>Password</label>

                            <div className="password-field">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    minLength="6"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="auth-submit"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login to TripMate →"}
                        </button>

                    </form>

                    <p className="auth-switch">
                        Don't have an account?
                        <Link to="/register"> Create Account</Link>
                    </p>

                    <Link to="/" className="back-home">
                        ← Back to Home
                    </Link>

                </div>
            </div>
        </div>
    );
}

export default Login;
