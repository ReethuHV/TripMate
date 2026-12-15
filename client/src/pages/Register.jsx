
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        const form = e.target;

        const name = form.name.value;
        const email = form.email.value;
        const password = form.password.value;
        const confirmPassword = form.confirmPassword.value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name,
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Registration failed");
                return;
            }

            alert("Registration successful! Please login.");
            navigate("/login");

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
                        <h1>
                            Discover More.<br />
                            Travel Further.
                        </h1>

                        <p>
                            Create your TripMate account and start
                            planning unforgettable journeys.
                        </p>
                    </div>

                    <span className="auth-visual-footer">
                        Your journey, your way.
                    </span>

                </div>
            </div>

            <div className="auth-form-panel">
                <div className="auth-card">

                    <Link to="/" className="auth-logo">
                        ✈ Trip<span>Mate</span>
                    </Link>

                    <h2>Create Account</h2>

                    <p className="auth-subtitle">
                        Join TripMate and start exploring!
                    </p>

                    <form onSubmit={handleRegister}>

                        <div className="auth-field">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label>Password</label>

                            <div className="password-field">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Create password"
                                    minLength="6"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <div className="auth-field">
                            <label>Confirm Password</label>

                            <div className="password-field">
                                <input
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="confirmPassword"
                                    placeholder="Confirm your password"
                                    minLength="6"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword
                                        )
                                    }
                                >
                                    {showConfirmPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="auth-submit"
                            disabled={loading}
                        >
                            {loading ? "Creating Account..." : "Create Account →"}
                        </button>

                    </form>

                    <p className="auth-switch">
                        Already have an account?
                        <Link to="/login"> Login</Link>
                    </p>

                    <Link to="/" className="back-home">
                        ← Back to Home
                    </Link>

                </div>
            </div>

        </div>
    );
}

export default Register;
