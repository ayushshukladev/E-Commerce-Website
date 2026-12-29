import React from "react";
import { Link } from "react-router-dom";

// Replace with your real details
const CONTACT = {
    email: "informayush@gmail.com",
    address: "Lucknow, Uttar Pradesh, India",
};

const SECTIONS = [
    {
        title: "Shop",
        links: [
            { to: "/shop", label: "All Products" },
            { to: "/cart", label: "My Cart" },
        ],
    },

    {
        title: "Company",
        links: [
            { to: "/about", label: "About Us" },
            { to: "/contact", label: "Contact" },
            { to: "/privacy", label: "Privacy Policy" },
        ],
    },
];

const styles = `
.footer {
    background: #111827;
    color: #9ca3af;
    padding: 48px 24px 20px;
    margin-top: auto;
}
.footer__content {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 32px;
}
.footer h3 { color: #fff; font-size: 1rem; margin: 0 0 14px; }
.footer ul { list-style: none; padding: 0; margin: 0; }
.footer li, .footer address p { margin: 0 0 10px; }
.footer address { font-style: normal; }
.footer a { color: inherit; text-decoration: none; }
.footer a:hover, .footer a:focus-visible { color: #60a5fa; }
.footer a.footer__brand {
    display: inline-block;
    color: #fff;
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 14px;
}
.footer__bottom {
    max-width: 1200px;
    margin: 32px auto 0;
    padding-top: 20px;
    border-top: 1px solid #374151;
    text-align: center;
    font-size: 0.875rem;
}
`;

const Footer = () => (
    <footer className="footer">
        <style>{styles}</style>

        <div className="footer__content">
            <div>
                <Link to="/" className="footer__brand">NetMart</Link>
                <p>Your online store for everyday shopping.</p>
            </div>

            {SECTIONS.map(({ title, links }) => (
                <nav key={title} aria-label={title}>
                    <h3>{title}</h3>
                    <ul>
                        {links.map(({ to, label }) => (
                            <li key={to}><Link to={to}>{label}</Link></li>
                        ))}
                    </ul>
                </nav>
            ))}

            <address>
                <h3>Get in Touch</h3>
                <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
                <p>{CONTACT.phone}</p>
                <p>{CONTACT.address}</p>
            </address>
        </div>

        <p className="footer__bottom">
            &copy; {new Date().getFullYear()} NetMart. All rights reserved.
        </p>
    </footer>
);

export default Footer;