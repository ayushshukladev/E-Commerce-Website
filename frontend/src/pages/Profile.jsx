
import React, { useContext, useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import {
    UserRound,
    Mail,
    LockKeyhole,
    Package,
    CalendarDays,
    CreditCard,
    MapPin,
    ShoppingBag,
    LogIn,
    UserPlus,
    Clock,
    CheckCircle2,
    Truck,
    XCircle
} from "lucide-react";

import "../styles/profile.css";

const Profile = () => {
    const auth = useContext(AuthContext) || {};
    const { user } = auth;
    const authToken =
        auth.token ||
        user?.token ||
        localStorage.getItem("auth.token") ||
        localStorage.getItem("token");
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState("profile");

    const [orders, setOrders] = useState([]);
    const [ordersLoading, setOrdersLoading] = useState(false);
    const [ordersError, setOrdersError] = useState("");

    const [registerData, setRegisterData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [registerLoading, setRegisterLoading] = useState(false);

    const [message, setMessage] = useState({
        text: "",
        type: ""
    });

    // Registration input handler
    const handleRegisterChange = (e) => {
        const { name, value } = e.target;

        setRegisterData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Register new user
    const handleRegister = async (e) => {
        e.preventDefault();

        setMessage({ text: "", type: "" });

        if (
            !registerData.name.trim() ||
            !registerData.email.trim() ||
            !registerData.password
        ) {
            setMessage({
                text: "Please fill in all required fields.",
                type: "error"
            });
            return;
        }

        if (registerData.password.length < 6) {
            setMessage({
                text: "Password must contain at least 6 characters.",
                type: "error"
            });
            return;
        }

        if (registerData.password !== registerData.confirmPassword) {
            setMessage({
                text: "Passwords do not match.",
                type: "error"
            });
            return;
        }

        setRegisterLoading(true);

        try {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: registerData.name.trim(),
                    email: registerData.email.trim().toLowerCase(),
                    password: registerData.password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                const errorMessage = data.message || data.error || "";

                if (
                    response.status === 409 ||
                    /already registered|already exists|duplicate|email.*taken/i.test(
                        errorMessage
                    )
                ) {
                    setMessage({
                        text: "Email already registered. Please login.",
                        type: "error"
                    });
                } else {
                    setMessage({
                        text: errorMessage || "Registration failed. Please try again.",
                        type: "error"
                    });
                }

                return;
            }

            setMessage({
                text: "Registration successful! Please login to continue.",
                type: "success"
            });

            setRegisterData({
                name: "",
                email: "",
                password: "",
                confirmPassword: ""
            });

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (error) {
            console.error("Registration error:", error);

            setMessage({
                text: "Unable to connect to server. Please try again.",
                type: "error"
            });

        } finally {
            setRegisterLoading(false);
        }
    };

    // Fetch logged-in user's order history
    useEffect(() => {
        if (!authToken) return;

        const fetchOrders = async () => {
            setOrdersLoading(true);
            setOrdersError("");

            try {
                const response = await fetch("/api/orders/myorders", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${authToken}`,
                        "Content-Type": "application/json"
                    }
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Unable to load order history."
                    );
                }

                setOrders(Array.isArray(data) ? data : data.orders || []);

            } catch (error) {
                console.error("Order history error:", error);
                setOrdersError(error.message);

            } finally {
                setOrdersLoading(false);
            }
        };

        fetchOrders();
    }, [authToken]);

    // Order status styling
    const getStatus = (status) => {
        const normalized = String(status || "Processing").toLowerCase();

        if (normalized === "delivered") {
            return {
                label: "Delivered",
                className: "status-delivered",
                icon: <CheckCircle2 size={15} />
            };
        }

        if (normalized === "shipped") {
            return {
                label: "Shipped",
                className: "status-shipped",
                icon: <Truck size={15} />
            };
        }

        if (
            normalized === "cancelled" ||
            normalized === "canceled"
        ) {
            return {
                label: "Cancelled",
                className: "status-cancelled",
                icon: <XCircle size={15} />
            };
        }

        if (normalized === "pending") {
            return {
                label: "Pending",
                className: "status-pending",
                icon: <Clock size={15} />
            };
        }

        return {
            label: "Processing",
            className: "status-processing",
            icon: <Package size={15} />
        };
    };

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    // Logged-out user registration screen
    if (!user) {
        return (
            <div className="profile-auth-page">

                <div className="profile-auth-card">

                    <div className="profile-auth-icon">
                        <UserPlus size={30} />
                    </div>

                    <h1>Create Your Account</h1>

                    <p className="profile-auth-subtitle">
                        Join NetMart and enjoy a better shopping experience.
                    </p>

                    {message.text && (
                        <div className={`profile-message ${message.type}`}>
                            {message.text}
                        </div>
                    )}

                    <form onSubmit={handleRegister}>

                        <div className="profile-input-group">
                            <label>Full Name</label>

                            <div className="profile-input-wrapper">
                                <UserRound size={18} />

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    value={registerData.name}
                                    onChange={handleRegisterChange}
                                    autoComplete="name"
                                    required
                                />
                            </div>
                        </div>

                        <div className="profile-input-group">
                            <label>Email Address</label>

                            <div className="profile-input-wrapper">
                                <Mail size={18} />

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={registerData.email}
                                    onChange={handleRegisterChange}
                                    autoComplete="email"
                                    required
                                />
                            </div>
                        </div>

                        <div className="profile-input-group">
                            <label>Password</label>

                            <div className="profile-input-wrapper">
                                <LockKeyhole size={18} />

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Create password"
                                    value={registerData.password}
                                    onChange={handleRegisterChange}
                                    autoComplete="new-password"
                                    minLength={6}
                                    required
                                />
                            </div>
                        </div>

                        <div className="profile-input-group">
                            <label>Confirm Password</label>

                            <div className="profile-input-wrapper">
                                <LockKeyhole size={18} />

                                <input
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="Confirm password"
                                    value={registerData.confirmPassword}
                                    onChange={handleRegisterChange}
                                    autoComplete="new-password"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="profile-register-btn"
                            disabled={registerLoading}
                        >
                            {registerLoading
                                ? "Creating Account..."
                                : "Create Account"
                            }

                            {!registerLoading && <UserPlus size={18} />}
                        </button>

                    </form>

                    <div className="profile-login-link">
                        Already have an account?

                        <Link to="/login">
                            Login Now
                        </Link>
                    </div>

                    <button
                        className="profile-back-home"
                        onClick={() => navigate("/")}
                    >
                        Back to Home
                    </button>

                </div>

            </div>
        );
    }

    // Logged-in user's profile
    return (
        <div className="profile-page">

            {/* Profile Header */}

            <div className="profile-page-header">

                <div>
                    <h1>My Account</h1>

                    <p>
                        Manage your account and track your orders.
                    </p>
                </div>

            </div>

            <div className="profile-layout">

                {/* Sidebar */}

                <aside className="profile-sidebar">

                    <div className="profile-user-card">

                        <div className="profile-avatar">
                            {(user.name || "U").charAt(0).toUpperCase()}
                        </div>

                        <h3>{user.name || "NetMart User"}</h3>

                        <p>{user.email}</p>

                    </div>

                    <div className="profile-navigation">

                        <button
                            className={activeTab === "profile" ? "active" : ""}
                            onClick={() => setActiveTab("profile")}
                        >
                            <UserRound size={19} />
                            My Profile
                        </button>

                        <button
                            className={activeTab === "orders" ? "active" : ""}
                            onClick={() => setActiveTab("orders")}
                        >
                            <Package size={19} />
                            My Orders
                        </button>

                    </div>

                </aside>

                {/* Main Content */}

                <main className="profile-main-content">

                    {activeTab === "profile" && (

                        <div className="profile-content-card">

                            <div className="profile-content-heading">
                                <div>
                                    <h2>Personal Information</h2>
                                    <p>Your registered account details.</p>
                                </div>

                                <UserRound size={24} />
                            </div>

                            <div className="profile-details-grid">

                                <div className="profile-detail">
                                    <span>
                                        <UserRound size={17} />
                                        Full Name
                                    </span>

                                    <strong>{user.name || "Not available"}</strong>
                                </div>

                                <div className="profile-detail">
                                    <span>
                                        <Mail size={17} />
                                        Email Address
                                    </span>

                                    <strong>{user.email || "Not available"}</strong>
                                </div>

                            </div>

                            <div className="profile-account-note">
                                <LockKeyhole size={20} />

                                <p>
                                    Your account information is securely
                                    associated with your NetMart account.
                                </p>
                            </div>

                            <button
                                className="profile-orders-button"
                                onClick={() => setActiveTab("orders")}
                            >
                                View My Orders
                                <Package size={18} />
                            </button>

                        </div>

                    )}

                    {activeTab === "orders" && (

                        <div className="profile-content-card">

                            <div className="profile-content-heading">
                                <div>
                                    <h2>My Order History</h2>
                                    <p>
                                        View and track your previous purchases.
                                    </p>
                                </div>

                                <ShoppingBag size={24} />
                            </div>

                            {ordersLoading ? (

                                <div className="profile-empty">
                                    Loading your orders...
                                </div>

                            ) : ordersError ? (

                                <div className="profile-empty">
                                    <Package size={38} />

                                    <h3>Unable to load orders</h3>

                                    <p>{ordersError}</p>

                                    <button
                                        onClick={() => window.location.reload()}
                                        className="profile-orders-button"
                                    >
                                        Try Again
                                    </button>
                                </div>

                            ) : orders.length === 0 ? (

                                <div className="profile-empty">
                                    <Package size={48} />

                                    <h3>No Orders Yet</h3>

                                    <p>
                                        You haven't placed any orders yet.
                                        Start shopping with NetMart!
                                    </p>

                                    <button
                                        className="profile-orders-button"
                                        onClick={() => navigate("/shop")}
                                    >
                                        Start Shopping
                                        <ShoppingBag size={18} />
                                    </button>
                                </div>

                            ) : (

                                <div className="profile-orders-list">

                                    {orders.map((order) => {

                                        const status = getStatus(order.status);

                                        return (
                                            <div
                                                className="profile-order-card"
                                                key={order._id}
                                            >

                                                <div className="profile-order-top">

                                                    <div>
                                                        <span className="order-small-label">
                                                            Order ID
                                                        </span>

                                                        <strong>
                                                            #{order._id}
                                                        </strong>
                                                    </div>

                                                    <span className={`order-status ${status.className}`}>
                                                        {status.icon}
                                                        {status.label}
                                                    </span>

                                                </div>

                                                <div className="profile-order-details">

                                                    <div>
                                                        <CalendarDays size={17} />

                                                        <span>
                                                            {formatDate(order.createdAt)}
                                                        </span>
                                                    </div>

                                                    <div>
                                                        <Package size={17} />

                                                        <span>
                                                            {order.items?.length || 0} Products
                                                        </span>
                                                    </div>

                                                    <div>
                                                        <CreditCard size={17} />

                                                        <strong>
                                                            ₹{Number(
                                                                order.totalPrice ?? order.totalAmount ?? 0
                                                            ).toLocaleString("en-IN")}
                                                        </strong>
                                                    </div>

                                                </div>

                                                {(order.address?.City || order.address?.city) && (
                                                    <div className="profile-order-address">
                                                        <MapPin size={16} />

                                                        <span>
                                                            Delivery to: {order.address.City || order.address.city}
                                                            {order.address.country ? `, ${order.address.country}` : ""}
                                                            {order.address.state ? `, ${order.address.state}` : ""}
                                                        </span>
                                                    </div>
                                                )}

                                                <div className="profile-order-bottom">

                                                    <span>
                                                        Payment: {order.paymentId
                                                            ? String(order.paymentId).startsWith("STUDENT_BYPASS_")
                                                                ? "Paid (Student Bypass)"
                                                                : "Paid"
                                                            : "Not confirmed"
                                                        }
                                                    </span>

                                                    <span>
                                                        {order.items?.reduce(
                                                            (sum, item) =>
                                                                sum + Number(item.qty || item.quantity || 1),
                                                            0
                                                        ) || 0} Total Items
                                                    </span>

                                                </div>

                                            </div>
                                        );
                                    })}

                                </div>

                            )}

                        </div>

                    )}

                </main>

            </div>

        </div>
    );
};

export default Profile;
