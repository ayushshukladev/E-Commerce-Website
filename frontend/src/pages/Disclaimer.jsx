
import React from "react";
import {
    ShieldAlert,
    Info,
    ShoppingBag,
    CreditCard,
    Truck,
    Globe,
    AlertTriangle,
    FileText,
} from "lucide-react";

const disclaimerSections = [
    {
        icon: <Info size={21} />,
        title: "1. General Information",
        content:
            "The information provided on NetMart is for general informational and shopping purposes. We make reasonable efforts to keep website information accurate and updated, but we do not guarantee that all information will always be complete, accurate, or current."
    },
    {
        icon: <ShoppingBag size={21} />,
        title: "2. Product Information",
        content:
            "Product images, descriptions, specifications, and colors are displayed for reference. Actual products may vary slightly due to photography, screen settings, or manufacturer updates. Customers are encouraged to review product details before placing an order."
    },
    {
        icon: <CreditCard size={21} />,
        title: "3. Pricing and Payments",
        content:
            "Product prices, discounts, and promotional offers may change without prior notice. While we try to maintain accurate pricing, errors may occasionally occur. Payment processing may be handled by third-party payment providers under their respective terms and policies."
    },
    {
        icon: <Truck size={21} />,
        title: "4. Orders and Delivery",
        content:
            "Order confirmation, shipping, and delivery estimates are provided for convenience. Delivery times may vary due to logistics, weather, service availability, or circumstances beyond our control."
    },
    {
        icon: <Globe size={21} />,
        title: "5. Third-Party Services and Links",
        content:
            "NetMart may contain links to third-party websites or services. We do not control or guarantee the accuracy, availability, or policies of external websites. Visiting third-party websites is at your own discretion."
    },
    {
        icon: <AlertTriangle size={21} />,
        title: "6. Limitation of Liability",
        content:
            "To the extent permitted by applicable law, NetMart shall not be responsible for indirect or unexpected losses arising from website interruptions, technical issues, or reliance on information displayed on the website. Nothing in this disclaimer excludes liability that cannot legally be excluded."
    },
    {
        icon: <FileText size={21} />,
        title: "7. Changes to This Disclaimer",
        content:
            "We reserve the right to update or modify this disclaimer whenever necessary. Changes will be published on this page, and the updated date will be revised accordingly."
    },
];

const Disclaimer = () => {
    return (
        <div className="disclaimer-page">
            <style>{`
        .disclaimer-page {
          min-height: 100vh;
          background: #09090b;
          color: #f4f4f5;
          padding: 65px 20px;
          font-family: inherit;
        }

        .disclaimer-container {
          max-width: 950px;
          margin: auto;
        }

        .disclaimer-hero {
          text-align: center;
          margin-bottom: 45px;
        }

        .disclaimer-main-icon {
          width: 76px;
          height: 76px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 22px;
          color: #f97316;
          background: rgba(249,115,22,.12);
          border: 1px solid rgba(249,115,22,.25);
          border-radius: 22px;
          box-shadow: 0 0 30px rgba(249,115,22,.12);
        }

        .disclaimer-label {
          color: #f97316;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .disclaimer-title {
          font-size: 46px;
          font-weight: 800;
          margin: 12px 0;
        }

        .disclaimer-title span {
          color: #f97316;
        }

        .disclaimer-subtitle {
          max-width: 650px;
          margin: auto;
          color: #a1a1aa;
          font-size: 15px;
          line-height: 1.8;
        }

        .disclaimer-date {
          display: inline-block;
          margin-top: 20px;
          padding: 9px 16px;
          background: #18181b;
          border: 1px solid #27272a;
          border-radius: 30px;
          color: #a1a1aa;
          font-size: 12px;
        }

        .disclaimer-intro {
          padding: 27px;
          background: #18181b;
          border: 1px solid #27272a;
          border-radius: 16px;
          margin-bottom: 20px;
        }

        .disclaimer-intro h2 {
          color: #fff;
          font-size: 20px;
          margin: 0 0 12px;
        }

        .disclaimer-intro p {
          color: #a1a1aa;
          font-size: 14px;
          line-height: 1.9;
          margin: 0;
        }

        .disclaimer-list {
          display: grid;
          gap: 15px;
        }

        .disclaimer-card {
          display: flex;
          align-items: flex-start;
          gap: 18px;
          padding: 25px;
          background: #18181b;
          border: 1px solid #27272a;
          border-radius: 15px;
          transition: .3s ease;
        }

        .disclaimer-card:hover {
          border-color: rgba(249,115,22,.7);
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(249,115,22,.06);
        }

        .disclaimer-card-icon {
          flex-shrink: 0;
          width: 45px;
          height: 45px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #f97316;
          background: rgba(249,115,22,.12);
          border-radius: 12px;
        }

        .disclaimer-card h3 {
          color: #fff;
          font-size: 17px;
          margin: 4px 0 10px;
        }

        .disclaimer-card p {
          color: #a1a1aa;
          font-size: 13px;
          line-height: 1.9;
          margin: 0;
        }

        .disclaimer-contact {
          margin-top: 25px;
          padding: 30px;
          text-align: center;
          background: #18181b;
          border: 1px solid #27272a;
          border-radius: 16px;
        }

        .disclaimer-contact h2 {
          color: #fff;
          font-size: 21px;
          margin: 0 0 12px;
        }

        .disclaimer-contact p {
          color: #a1a1aa;
          font-size: 14px;
          line-height: 1.8;
          margin: 0;
        }

        .disclaimer-contact a {
          display: inline-block;
          margin-top: 17px;
          color: #f97316;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
          transition: .2s ease;
        }

        .disclaimer-contact a:hover {
          color: #fb923c;
        }

        .disclaimer-footer {
          text-align: center;
          color: #71717a;
          font-size: 12px;
          margin-top: 35px;
        }

        @media(max-width: 600px) {
          .disclaimer-page {
            padding: 45px 15px;
          }

          .disclaimer-title {
            font-size: 34px;
          }

          .disclaimer-card {
            padding: 19px;
            gap: 13px;
          }

          .disclaimer-card h3 {
            font-size: 15px;
          }

          .disclaimer-card p {
            font-size: 12px;
          }

          .disclaimer-intro,
          .disclaimer-contact {
            padding: 22px;
          }
        }
      `}</style>

            <div className="disclaimer-container">

                {/* Header */}
                <div className="disclaimer-hero">
                    <div className="disclaimer-main-icon">
                        <ShieldAlert size={35} />
                    </div>

                    <p className="disclaimer-label">IMPORTANT INFORMATION</p>

                    <h1 className="disclaimer-title">
                        Website <span>Disclaimer</span>
                    </h1>

                    <p className="disclaimer-subtitle">
                        Please read this disclaimer carefully before using
                        NetMart. It explains important information about our
                        website, products, services, and responsibilities.
                    </p>

                    <div className="disclaimer-date">
                        Last Updated: December 30, 2026
                    </div>
                </div>

                {/* Introduction */}
                <div className="disclaimer-intro">
                    <h2>Welcome to NetMart!</h2>
                    <p>
                        NetMart is an e-commerce platform designed to provide
                        customers with a convenient online shopping experience.
                        By accessing or using this website, you acknowledge
                        that you have read and understood this disclaimer.
                    </p>
                </div>

                {/* Disclaimer Sections */}
                <div className="disclaimer-list">
                    {disclaimerSections.map((section, index) => (
                        <div className="disclaimer-card" key={index}>
                            <div className="disclaimer-card-icon">
                                {section.icon}
                            </div>

                            <div>
                                <h3>{section.title}</h3>
                                <p>{section.content}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Contact */}
                <div className="disclaimer-contact">
                    <h2>
                        Need More <span style={{ color: "#f97316" }}>Information?</span>
                    </h2>

                    <p>
                        If you have any questions regarding this disclaimer,
                        please contact the NetMart team.
                    </p>

                    <a href="mailto:informayush@gmail.com">
                        informayush@gmail.com
                    </a>
                </div>

                <p className="disclaimer-footer">
                    © {new Date().getFullYear()} NetMart. All Rights Reserved.
                </p>

            </div>
        </div>
    );
};

export default Disclaimer;
