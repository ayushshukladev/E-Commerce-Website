import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";
import "../styles/navbar.css";

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        <nav className="navbar">

            {/* BRAND */}
            <div className="navbar__brand">
                <Link to="/">
                    <img
                        src="/NetMart_White_Back.png"
                        alt="NetMart Logo"
                        className="navbar__logo"
                    />
                    <span>NetMart</span>
                </Link>
            </div>

            {/* NAVIGATION LINKS */}
            <ul className="navbar__links">

                <li>
                    <Link to="/shop">Shop</Link>
                </li>

                <li>
                    <Link to="/cart">Cart</Link>
                </li>

                {user ? (
                    <>
                        <li>
                            <Link to="/profile">
                                Hi, {user.name}
                            </Link>
                        </li>

                        {user.role === "admin" && (
                            <li>
                                <Link to="/admin">Admin</Link>
                            </li>
                        )}

                        <li>
                            <button
                                onClick={handleLogout}
                                className="btn-logout"
                            >
                                Logout
                            </button>
                        </li>
                    </>
                ) : (
                    <li>
                        <Link to="/login">Login</Link>
                    </li>
                )}

            </ul>
        </nav>
    );
};

export default Navbar;