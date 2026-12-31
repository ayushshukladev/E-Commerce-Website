
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
    CheckCircle2,
    Package,
    ShoppingBag,
    ArrowRight,
    Truck,
    ShieldCheck
} from "lucide-react";

const OrderSuccess = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const order = location.state?.order;

    const orderId = order?._id || order?.id || "NM" + Date.now();
    const orderDate = new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    const styles = {
        page: {
            minHeight: "75vh",
            background: "#f8fafc",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "50px 20px",
            fontFamily: "Arial, sans-serif"
        },
        container: {
            width: "100%",
            maxWidth: "650px",
            background: "#ffffff",
            borderRadius: "16px",
            padding: "45px 35px",
            textAlign: "center",
            boxShadow: "0 8px 35px rgba(0,0,0,0.07)"
        },
        iconWrapper: {
            width: "85px",
            height: "85px",
            background: "#dcfce7",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 25px"
        },
        heading: {
            fontSize: "30px",
            fontWeight: "700",
            color: "#166534",
            marginBottom: "12px"
        },
        description: {
            fontSize: "15px",
            color: "#64748b",
            lineHeight: "1.7",
            marginBottom: "30px"
        },
        details: {
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "10px",
            padding: "22px",
            marginBottom: "28px",
            textAlign: "left"
        },
        detailRow: {
            display: "flex",
            justifyContent: "space-between",
            gap: "12px",
            padding: "10px 0",
            fontSize: "14px",
            borderBottom: "1px solid #e2e8f0"
        },
        label: {
            color: "#64748b"
        },
        value: {
            color: "#1e293b",
            fontWeight: "600",
            textAlign: "right",
            wordBreak: "break-word"
        },
        status: {
            color: "#16a34a",
            fontWeight: "600"
        },
        info: {
            display: "flex",
            alignItems: "center",
            gap: "12px",
            background: "#fff7ed",
            borderRadius: "9px",
            padding: "16px",
            textAlign: "left",
            marginBottom: "28px"
        },
        infoText: {
            fontSize: "13px",
            color: "#7c2d12",
            lineHeight: "1.6",
            margin: 0
        },
        buttonGroup: {
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap"
        },
        primaryButton: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "9px",
            padding: "14px 22px",
            background: "#f97316",
            color: "#ffffff",
            border: "none",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer"
        },
        secondaryButton: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "9px",
            padding: "14px 22px",
            background: "#ffffff",
            color: "#334155",
            border: "1px solid #cbd5e1",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer"
        },
        footer: {
            marginTop: "30px",
            paddingTop: "20px",
            borderTop: "1px solid #e2e8f0",
            color: "#94a3b8",
            fontSize: "12px"
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.container}>

                {/* Success Icon */}

                <div style={styles.iconWrapper}>
                    <CheckCircle2
                        size={52}
                        color="#16a34a"
                        strokeWidth={2}
                    />
                </div>

                {/* Success Message */}

                <h1 style={styles.heading}>
                    Order Placed Successfully!
                </h1>

                <p style={styles.description}>
                    Thank you for shopping with NetMart.
                    Your order has been received successfully.
                    We will keep you updated about your order.
                </p>

                {/* Order Details */}

                <div style={styles.details}>

                    <h3 style={{
                        margin: "0 0 15px",
                        color: "#1e293b",
                        fontSize: "17px"
                    }}>
                        Order Information
                    </h3>

                    <div style={styles.detailRow}>
                        <span style={styles.label}>Order ID</span>
                        <span style={styles.value}>{orderId}</span>
                    </div>

                    <div style={styles.detailRow}>
                        <span style={styles.label}>Order Date</span>
                        <span style={styles.value}>{orderDate}</span>
                    </div>

                    <div style={styles.detailRow}>
                        <span style={styles.label}>Payment Status</span>
                        <span style={styles.status}>
                            Payment Successful
                        </span>
                    </div>

                    <div style={{
                        ...styles.detailRow,
                        borderBottom: "none"
                    }}>
                        <span style={styles.label}>Total Amount</span>
                        <span style={{
                            ...styles.value,
                            color: "#f97316",
                            fontSize: "18px"
                        }}>
                            ₹{order?.totalAmount?.toLocaleString("en-IN") || "Paid"}
                        </span>
                    </div>

                </div>

                {/* Delivery Information */}

                <div style={styles.info}>
                    <Truck size={27} color="#ea580c" />

                    <p style={styles.infoText}>
                        <strong>What's next?</strong><br />
                        Your order will be processed shortly.
                        Keep checking your order status for delivery updates.
                    </p>
                </div>

                {/* Buttons */}

                <div style={styles.buttonGroup}>

                    <button
                        style={styles.primaryButton}
                        onClick={() => navigate("/shop")}
                        onMouseOver={(e) => {
                            e.currentTarget.style.background = "#ea580c";
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.background = "#f97316";
                        }}
                    >
                        <ShoppingBag size={18} />
                        Continue Shopping
                        <ArrowRight size={17} />
                    </button>

                    <button
                        style={styles.secondaryButton}
                        onClick={() => navigate("/")}
                    >
                        Back to Home
                    </button>

                </div>

                {/* Footer */}

                <div style={styles.footer}>
                    <ShieldCheck
                        size={15}
                        style={{
                            verticalAlign: "middle",
                            marginRight: "5px"
                        }}
                    />
                    Thank you for choosing NetMart — Shop Smart, Live Better.
                </div>

            </div>
        </div>
    );
};

export default OrderSuccess;
