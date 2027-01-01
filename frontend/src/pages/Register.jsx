
import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/auth.css";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const passwordStrength = () => {
        if (!password) return 0;

        let score = 0;

        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        return score;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Registration failed.");
            }

            login(data, data.generatedToken);
            navigate("/");
        } catch (err) {
            console.error("Registration Error:", err);
            setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const strength = passwordStrength();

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
                            JOIN NETMART
                        </span>

                        <h1>
                            Your world of
                            <span> shopping.</span>
                        </h1>

                        <p>
                            Create your account and explore a smarter,
                            simpler and more convenient shopping experience.
                        </p>

                        <div className="auth-feature">
                            <span>01</span>
                            <div>
                                <strong>Discover more</strong>
                                <p>Explore products across categories.</p>
                            </div>
                        </div>

                        <div className="auth-feature">
                            <span>02</span>
                            <div>
                                <strong>Shop with convenience</strong>
                                <p>Keep your shopping experience organised.</p>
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
                                CREATE YOUR ACCOUNT
                            </span>
                            <h2>Get started!</h2>
                            <p>Create an account to start shopping with NetMart.</p>
                        </div>

                        {error && (
                            <div className="auth-error" role="alert">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="auth-form">

                            <div className="auth-input-group">
                                <label htmlFor="register-name">
                                    Full Name
                                </label>
                                <input
                                    id="register-name"
                                    type="text"
                                    placeholder="Enter your full name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    autoComplete="name"
                                    required
                                />
                            </div>

                            <div className="auth-input-group">
                                <label htmlFor="register-email">
                                    Email Address
                                </label>
                                <input
                                    id="register-email"
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    autoComplete="email"
                                    required
                                />
                            </div>

                            <div className="auth-input-group">
                                <label htmlFor="register-password">
                                    Password
                                </label>

                                <div className="auth-password-wrapper">
                                    <input
                                        id="register-password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Create a password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        autoComplete="new-password"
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

                                {password && (
                                    <div className="password-strength">
                                        <div className="strength-bars">
                                            {[1, 2, 3, 4].map((level) => (
                                                <span
                                                    key={level}
                                                    className={level <= strength ? `active strength-${strength}` : ""}
                                                />
                                            ))}
                                        </div>
                                        <small>
                                            Password strength: {
                                                ["Weak", "Fair", "Good", "Strong", "Very Strong"][strength]
                                            }
                                        </small>
                                    </div>
                                )}
                            </div>

                            <button
                                type="submit"
                                className="auth-submit-btn"
                                disabled={loading}
                            >
                                {loading ? "Creating Account..." : "Create Account"}
                                <span>→</span>
                            </button>

                        </form>

                        <div className="auth-switch">
                            Already have an account?
                            <Link to="/login"> Sign In</Link>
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

export default Register;
