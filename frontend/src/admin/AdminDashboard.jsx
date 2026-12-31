
import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
    const { user, token } = useContext(AuthContext);
    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalOrders: 0,
        totalProducts: 0,
        totalUsers: 0,
        totalRevenue: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!user || user.role?.toLowerCase() !== "admin") {
            navigate("/", { replace: true });
            return;
        }

        const fetchStats = async () => {
            try {
                setLoading(true);

                const res = await fetch("/api/analytics", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = await res.json();

                if (!res.ok) {
                    throw new Error(
                        data.message || "Unable to fetch dashboard statistics"
                    );
                }

                setStats({
                    totalOrders: Number(data.totalOrders) || 0,
                    totalProducts: Number(data.totalProducts) || 0,
                    totalUsers: Number(data.totalUsers) || 0,
                    totalRevenue: Number(data.totalRevenue) || 0
                });

            } catch (err) {
                console.error("Dashboard error:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchStats();
        } else {
            setError("Authentication token not found.");
            setLoading(false);
        }

    }, [user, token, navigate]);

    const cards = [
        { title: "Total Orders", value: stats.totalOrders },
        { title: "Total Products", value: stats.totalProducts },
        { title: "Total Users", value: stats.totalUsers },
        {
            title: "Total Revenue",
            value: `₹${stats.totalRevenue.toFixed(2)}`
        }
    ];

    const actions = [
        {
            title: "+ Add Product",
            path: "/admin/add-product"
        },
        {
            title: "Manage Products",
            path: "/admin/products"
        },
        {
            title: "Manage Orders",
            path: "/admin/Orders"
        },
        {
            title: "Users Directory",
            path: "/admin/user"
        }
    ];

    const cardStyle = {
        padding: "25px",
        background: "#18181b",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "12px",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        gap: "10px"
    };

    return (
        <div style={{
            padding: "30px 20px",
            maxWidth: "1100px",
            margin: "0 auto",
            color: "#fff",
            minHeight: "70vh"
        }}>

            <div style={{
                display: "flex",
                alignItems: "center",
                gap: "15px"
            }}>
                <img
                    src="/NetMart_logo.png"
                    alt="NetMart"
                    style={{
                        width: "45px",
                        height: "45px",
                        objectFit: "cover",
                        borderRadius: "8px"
                    }}
                />

                <h2>Admin Dashboard</h2>
            </div>

            <p style={{ color: "#a1a1aa", marginBottom: "30px" }}>
                Welcome back,{" "}
                <strong style={{ color: "#f97316" }}>
                    {user?.name}
                </strong>
            </p>

            <h3 style={{ marginBottom: "20px" }}>
                Store Overview
            </h3>

            {loading ? (
                <p style={{ color: "#f97316" }}>
                    Loading dashboard statistics...
                </p>
            ) : error ? (
                <p style={{ color: "#ef4444" }}>
                    {error}
                </p>
            ) : (
                <div style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(200px, 1fr))",
                    gap: "20px"
                }}>
                    {cards.map((card) => (
                        <div key={card.title} style={cardStyle}>
                            <h4 style={{ color: "#a1a1aa" }}>
                                {card.title}
                            </h4>

                            <div style={{
                                fontSize: "2rem",
                                fontWeight: "700",
                                color: "#f97316"
                            }}>
                                {card.value}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div style={{
                marginTop: "40px",
                padding: "30px",
                background: "#18181b",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.08)"
            }}>
                <h3 style={{
                    marginBottom: "25px",
                    color: "#f97316"
                }}>
                    Administrative Controls
                </h3>

                <div style={{
                    display: "flex",
                    gap: "15px",
                    flexWrap: "wrap"
                }}>
                    {actions.map((action) => (
                        <button
                            key={action.path}
                            className="btn"
                            onClick={() => navigate(action.path)}
                        >
                            {action.title}
                        </button>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default AdminDashboard;
