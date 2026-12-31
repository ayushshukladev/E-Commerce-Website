
import React, { useState, useContext } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/auth.css";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed.");
            }

            const { token, user, ...rest } = data;

            if (!token) {
                throw new Error("Login response has no token.");
            }

            // Get authenticated user information
            const authenticatedUser = user || rest;

            if (!authenticatedUser || !authenticatedUser.role) {
                throw new Error(
                    "User role is missing from the login response."
                );
            }

            // Save user and token in AuthContext
            login(authenticatedUser, token);

            // Role-based navigation
            if (authenticatedUser.role.toLowerCase() === "admin") {
                navigate("/admin", { replace: true });
            } else {
                navigate(
                    location.state?.from || "/Profile",
                    { replace: true }
                );
            }

        } catch (err) {
            console.error("Login Error:", err);
            setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="auth-page">
            <div className="auth-card">

                <div className="auth-visual">
                    <Link to="/" className="auth-brand">
                        <span className="auth-logo">N</span>
                        <span>Net<span>Mart</span></span>
                    </Link>

                    <div className="auth-visual-content">
                        <span className="auth-eyebrow">
                            WELCOME BACK
                        </span>

                        <h1>
                            Shopping made
                            <span> smarter.</span>
                        </h1>

                        <p>
                            Discover products you love, enjoy effortless
                            shopping and experience convenience with NetMart.
                        </p>

                        <div className="auth-feature">
                            <span>01</span>
                            <div>
                                <strong>Everything in one place</strong>
                                <p>Explore your favourite products.</p>
                            </div>
                        </div>

                        <div className="auth-feature">
                            <span>02</span>
                            <div>
                                <strong>Simple shopping experience</strong>
                                <p>Your shopping journey starts here.</p>
                            </div>
                        </div>
                    </div>

                    <div className="auth-visual-footer">
                        YOUR ONE SHOP FOR ALL NEEDS.
                    </div>
                </div>

                <div className="auth-form-section">
                    <div className="auth-form-wrapper">

                        <div className="auth-mobile-brand">
                            <span className="auth-logo">N</span>
                            <span>Net<span>Mart</span></span>
                        </div>

                        <div className="auth-heading">
                            <span className="auth-eyebrow">
                                ACCOUNT ACCESS
                            </span>
                            <h2>Welcome back!</h2>
                            <p>Sign in to continue shopping with NetMart.</p>
                        </div>

                        {error && (
                            <div className="auth-error" role="alert">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="auth-form">

                            <div className="auth-input-group">
                                <label htmlFor="login-email">
                                    Email Address
                                </label>
                                <input
                                    id="login-email"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    autoComplete="email"
                                    required
                                />
                            </div>

                            <div className="auth-input-group">
                                <label htmlFor="login-password">
                                    Password
                                </label>

                                <div className="auth-password-wrapper">
                                    <input
                                        id="login-password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        autoComplete="current-password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="auth-password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="auth-submit-btn"
                                disabled={loading}
                            >
                                {loading ? "Signing In..." : "Sign In"}
                                <span>→</span>
                            </button>

                        </form>

                        <div className="auth-switch">
                            Don't have an account?
                            <Link to="/register"> Create Account</Link>
                        </div>

                        <div className="auth-bottom-text">
                            © {new Date().getFullYear()} NetMart. All rights reserved.
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default Login;
