
import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import { AuthContext } from "../context/AuthContext";
import "../styles/navbar.css";

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);

    const navigate = useNavigate();
    const location = useLocation();

    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const navRef = useRef(null);

    // Cart counter
    const cartCount = useSelector((state) => {
        if (!state.cart) return 0;

        if (typeof state.cart.totalQuantity === "number") {
            return state.cart.totalQuantity;
        }

        if (Array.isArray(state.cart.cartItems)) {
            return state.cart.cartItems.reduce(
                (sum, item) => sum + (item.quantity || 1),
                0
            );
        }

        return 0;
    });

    // User role
    const isAdmin = user?.role?.toLowerCase() === "admin";

    // User initial
    const userInitial = user?.name
        ? user.name.trim().charAt(0).toUpperCase()
        : "U";

    // Close mobile menu
    const closeMenu = () => setMenuOpen(false);

    // Admin dashboard navigation
    const handleAdminNavigation = () => {
        closeMenu();
        navigate("/admin");
    };

    // Logout
    const handleLogout = async () => {
        try {
            await logout();
            closeMenu();
            navigate("/login");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    // Close menu after route changes
    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    // Navbar scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 8);
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Close menu on outside click and Escape
    useEffect(() => {
        if (!menuOpen) return;

        const handleClickOutside = (event) => {
            if (
                navRef.current &&
                !navRef.current.contains(event.target)
            ) {
                closeMenu();
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

            document.removeEventListener(
                "keydown",
                handleKeyDown
            );
        };
    }, [menuOpen]);

    return (
        <nav
            ref={navRef}
            className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}
            aria-label="Main navigation"
        >
            <div className="navbar__inner">

                {/* BRAND */}
                <div className="navbar__brand">
                    <Link
                        to="/"
                        className="navbar__brand-link"
                        onClick={closeMenu}
                    >
                        <img
                            src="/NetMart_logo.png"
                            alt="NetMart Logo"
                            className="navbar__logo"
                        />

                        <span className="navbar__brand-text">
                            Net
                            <span className="navbar__brand-accent">
                                Mart
                            </span>
                        </span>
                    </Link>
                </div>

                {/* MOBILE CONTROLS */}
                <div className="navbar__mobile-actions">

                    <NavLink
                        to="/cart"
                        className="navbar__mobile-cart"
                        aria-label={`Cart ${cartCount} items`}
                        onClick={closeMenu}
                    >
                        <svg
                            className="navbar__icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="9" cy="21" r="1" />
                            <circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                        </svg>

                        {cartCount > 0 && (
                            <span className="navbar__cart-badge">
                                {cartCount}
                            </span>
                        )}
                    </NavLink>

                    <button
                        type="button"
                        className={`navbar__toggle ${menuOpen ? "is-open" : ""}`}
                        onClick={() => setMenuOpen(prev => !prev)}
                        aria-label={
                            menuOpen
                                ? "Close navigation menu"
                                : "Open navigation menu"
                        }
                        aria-expanded={menuOpen}
                        aria-controls="navbar-menu"
                    >
                        <span className="navbar__toggle-bar" />
                        <span className="navbar__toggle-bar" />
                        <span className="navbar__toggle-bar" />
                    </button>
                </div>

                {/* NAVIGATION LINKS */}
                <ul
                    id="navbar-menu"
                    className={`navbar__links ${menuOpen ? "navbar__links--open" : ""
                        }`}
                >

                    {/* SHOP */}
                    <li className="navbar__item">
                        <NavLink
                            to="/shop"
                            className={({ isActive }) =>
                                `navbar__link ${isActive ? "navbar__link--active" : ""
                                }`
                            }
                            onClick={closeMenu}
                        >
                            Shop
                        </NavLink>
                    </li>

                    {/* CART */}
                    <li className="navbar__item navbar__item--cart">
                        <NavLink
                            to="/cart"
                            className={({ isActive }) =>
                                `navbar__link navbar__cart-link ${isActive ? "navbar__link--active" : ""
                                }`
                            }
                            onClick={closeMenu}
                        >
                            <svg
                                className="navbar__icon"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <circle cx="9" cy="21" r="1" />
                                <circle cx="20" cy="21" r="1" />
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                            </svg>

                            <span>Cart</span>

                            {cartCount > 0 && (
                                <span className="navbar__cart-badge">
                                    {cartCount}
                                </span>
                            )}
                        </NavLink>
                    </li>

                    {user ? (
                        <>
                            {/* USER PROFILE */}
                            <li className="navbar__item">
                                <NavLink
                                    to="/profile"
                                    className={({ isActive }) =>
                                        `navbar__link navbar__profile-link ${isActive
                                            ? "navbar__link--active"
                                            : ""
                                        }`
                                    }
                                    onClick={closeMenu}
                                >
                                    <span
                                        className="navbar__avatar"
                                        aria-hidden="true"
                                    >
                                        {userInitial}
                                    </span>

                                    <span className="navbar__greeting">
                                        Hi, {user.name}
                                    </span>
                                </NavLink>
                            </li>

                            {/* ADMIN DASHBOARD */}
                            {isAdmin && (
                                <li className="navbar__item">
                                    <button
                                        type="button"
                                        className="navbar__link navbar__admin-link"
                                        onClick={handleAdminNavigation}
                                    >
                                        Admin
                                    </button>
                                </li>
                            )}

                            {/* LOGOUT */}
                            <li className="navbar__item">
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="btn-logout navbar__logout-btn"
                                >
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        /* LOGIN */
                        <li className="navbar__item">
                            <NavLink
                                to="/login"
                                className="navbar__login-btn"
                                onClick={closeMenu}
                            >
                                Login
                            </NavLink>
                        </li>
                    )}

                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
