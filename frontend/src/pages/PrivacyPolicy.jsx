
import React from "react";
import { ShieldCheck, Lock, Database, Cookie, UserCheck } from "lucide-react";

const PrivacyPolicy = () => {
    const sections = [
        {
            icon: <Database size={20} />,
            title: "1. Information We Collect",
            content:
                "When you use NetMart, we may collect basic information such as your name, email address, phone number, shipping address, and order details. This information helps us provide a smooth shopping experience."
        },
        {
            icon: <Lock size={20} />,
            title: "2. How We Use Your Information",
            content:
                "Your information may be used to process orders, manage your account, provide customer support, improve our website, and send important order-related updates."
        },
        {
            icon: <ShieldCheck size={20} />,
            title: "3. Information Security",
            content:
                "We aim to protect your personal information using reasonable security practices. However, no online platform can guarantee complete security."
        },
        {
            icon: <Cookie size={20} />,
            title: "4. Cookies",
            content:
                "NetMart may use cookies and similar technologies to improve website functionality, remember preferences, and understand how visitors use our website."
        },
        {
            icon: <UserCheck size={20} />,
            title: "5. Sharing of Information",
            content:
                "We do not intend to sell your personal information. Information may be shared with trusted service providers when necessary to operate the website, process payments, or deliver orders."
        },
        {
            icon: <UserCheck size={20} />,
            title: "6. Your Privacy Choices",
            content:
                "You may contact us to request access to, correction of, or deletion of your personal information, subject to applicable legal requirements."
        }
    ];

    return (
        <div style={styles.page}>
            <style>{`
        * { box-sizing: border-box; }

        .privacy-card {
          transition: 0.3s ease;
        }

        .privacy-card:hover {
          border-color: #f97316 !important;
          transform: translateY(-3px);
        }

        .privacy-icon {
          color: #f97316;
          background: rgba(249, 115, 22, 0.12);
          padding: 12px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media (max-width: 600px) {
          .privacy-heading { font-size: 32px !important; }
          .privacy-card { padding: 20px !important; }
        }
      `}</style>

            <div style={styles.container}>
                <div style={styles.hero}>
                    <div style={styles.mainIcon}>
                        <ShieldCheck size={34} />
                    </div>

                    <p style={styles.label}>YOUR PRIVACY MATTERS</p>

                    <h1 className="privacy-heading" style={styles.heading}>
                        Privacy <span style={{ color: "#f97316" }}>Policy</span>
                    </h1>

                    <p style={styles.subtitle}>
                        Your trust matters to us. Learn how NetMart handles your
                        information while you shop with confidence.
                    </p>

                    <div style={styles.updated}>
                        Last Updated: December 30, 2026
                    </div>
                </div>

                <div style={styles.intro}>
                    <h2>Welcome to NetMart!</h2>
                    <p>
                        This Privacy Policy explains how NetMart collects, uses, and
                        protects information when you visit or use our e-commerce
                        website. By using our website, you acknowledge this policy.
                    </p>
                </div>

                <div style={styles.sections}>
                    {sections.map((section, index) => (
                        <div className="privacy-card" style={styles.card} key={index}>
                            <div className="privacy-icon">{section.icon}</div>

                            <div>
                                <h3 style={styles.cardTitle}>{section.title}</h3>
                                <p style={styles.cardText}>{section.content}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={styles.contact}>
                    <h2>
                        Questions About Your <span style={{ color: "#f97316" }}>Privacy?</span>
                    </h2>
                    <p>
                        If you have questions about this Privacy Policy, please contact
                        the NetMart team through our Contact page.
                    </p>
                </div>

                <p style={styles.footer}>
                    © {new Date().getFullYear()} NetMart. All Rights Reserved.
                </p>
            </div>
        </div>
    );
};

const styles = {
    page: {
        minHeight: "100vh",
        background: "#09090b",
        color: "#f4f4f5",
        padding: "65px 20px",
        fontFamily: "Arial, sans-serif"
    },
    container: {
        maxWidth: "950px",
        margin: "0 auto"
    },
    hero: {
        textAlign: "center",
        marginBottom: "45px"
    },
    mainIcon: {
        width: "75px",
        height: "75px",
        borderRadius: "22px",
        background: "rgba(249,115,22,0.12)",
        color: "#f97316",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 25px",
        boxShadow: "0 0 35px rgba(249,115,22,0.15)"
    },
    label: {
        color: "#f97316",
        fontSize: "12px",
        fontWeight: "bold",
        letterSpacing: "3px"
    },
    heading: {
        fontSize: "48px",
        fontWeight: "800",
        margin: "12px 0"
    },
    subtitle: {
        color: "#a1a1aa",
        fontSize: "16px",
        lineHeight: "1.8",
        maxWidth: "620px",
        margin: "0 auto"
    },
    updated: {
        display: "inline-block",
        marginTop: "22px",
        padding: "9px 16px",
        background: "#18181b",
        border: "1px solid #27272a",
        borderRadius: "30px",
        color: "#a1a1aa",
        fontSize: "12px"
    },
    intro: {
        padding: "28px",
        background: "#18181b",
        border: "1px solid #27272a",
        borderRadius: "16px",
        marginBottom: "22px"
    },
    sections: {
        display: "grid",
        gap: "16px"
    },
    card: {
        display: "flex",
        alignItems: "flex-start",
        gap: "20px",
        padding: "25px",
        background: "#18181b",
        border: "1px solid #27272a",
        borderRadius: "16px"
    },
    cardTitle: {
        fontSize: "18px",
        margin: "5px 0 10px",
        color: "#fafafa"
    },
    cardText: {
        color: "#a1a1aa",
        fontSize: "14px",
        lineHeight: "1.8",
        margin: 0
    },
    contact: {
        textAlign: "center",
        marginTop: "35px",
        padding: "35px 25px",
        background: "#18181b",
        border: "1px solid #27272a",
        borderRadius: "16px"
    },
    footer: {
        textAlign: "center",
        color: "#71717a",
        fontSize: "12px",
        marginTop: "40px"
    }
};

export default PrivacyPolicy;
