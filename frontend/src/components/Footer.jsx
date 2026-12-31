
import React from "react";
import { Link } from "react-router-dom";
import {
    ShoppingBag,
    Mail,
    MapPin,
    ArrowUpRight,
} from "lucide-react";

const CONTACT = {
    email: "informayush@gmail.com",
    location: "Lucknow, Uttar Pradesh, India",
};

const styles = `
.footer {
  position: relative;
  background: #09090b;
  color: #a1a1aa;
  border-top: 1px solid rgba(249,115,22,0.25);
  margin-top: auto;
  overflow: hidden;
}

.footer::before {
  content: "";
  position: absolute;
  top: -160px;
  left: 15%;
  width: 350px;
  height: 250px;
  background: rgba(249,115,22,0.08);
  filter: blur(100px);
  pointer-events: none;
}

.footer__container {
  position: relative;
  max-width: 1250px;
  margin: auto;
  padding: 55px 25px 22px;
}

.footer__content {
  display: grid;
  grid-template-columns: 1.6fr 0.8fr 1fr 1.3fr;
  gap: 45px;
  padding-bottom: 45px;
}

.footer__brand {
  display: inline-flex;
  align-items: center;
  color: #fff;
  text-decoration: none;
  font-size: 27px;
  font-weight: 800;
  margin-bottom: 17px;
  transition: .3s ease;
}

.footer__brand span {
  color: #f97316;
}

.footer__brand-icon {
  width: 43px;
  height: 43px;
  background: #f97316;
  color: #09090b;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  transition: .3s ease;
}

.footer__brand:hover .footer__brand-icon {
  transform: rotate(-10deg) scale(1.08);
  box-shadow: 0 0 22px rgba(249,115,22,.35);
}

.footer__description {
  max-width: 270px;
  color: #a1a1aa;
  font-size: 13px;
  line-height: 1.9;
  margin: 0;
}

.footer__heading {
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  margin: 8px 0 23px;
}

.footer__links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer__links li {
  margin-bottom: 15px;
}

.footer__links a {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #a1a1aa;
  text-decoration: none;
  font-size: 13px;
  transition: .25s ease;
}

.footer__links a svg {
  opacity: 0;
  transition: .2s ease;
}

.footer__links a:hover {
  color: #f97316;
  transform: translateX(5px);
}

.footer__links a:hover svg {
  opacity: 1;
}

.footer__contact-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 17px;
  font-size: 13px;
  line-height: 1.7;
}

.footer__contact-item svg {
  color: #f97316;
  flex-shrink: 0;
  margin-top: 2px;
}

.footer__contact-item a {
  color: #a1a1aa;
  text-decoration: none;
  overflow-wrap: anywhere;
  transition: .2s ease;
}

.footer__contact-item a:hover {
  color: #f97316;
}

.footer__bottom {
  border-top: 1px solid #27272a;
  padding-top: 21px;
  text-align: center;
  color: #71717a;
  font-size: 12px;
}

@media (max-width: 850px) {
  .footer__content {
    grid-template-columns: repeat(2, 1fr);
    gap: 35px;
  }
}

@media (max-width: 480px) {
  .footer__container {
    padding: 40px 20px 20px;
  }

  .footer__content {
    grid-template-columns: 1fr 1fr;
    gap: 30px 18px;
  }

  .footer__brand-section {
    grid-column: 1 / -1;
  }

  .footer__contact-section {
    grid-column: 1 / -1;
  }

  .footer__bottom {
    line-height: 1.8;
  }
}
`;

const Footer = () => {
    return (
        <footer className="footer">
            <style>{styles}</style>

            <div className="footer__container">
                <div className="footer__content">

                    {/* NetMart Brand */}
                    <div className="footer__brand-section">
                        <Link to="/" className="footer__brand">
                            <div className="footer__brand-icon">
                                <img
                                    src="/NetMart_logo.png"
                                    alt="NetMart Logo"
                                    className="navbar__logo"
                                />
                            </div>
                            Net<span>Mart</span>
                        </Link>

                        <p className="footer__description">
                            Your one shop for all needs. Discover quality products
                            and enjoy a simple, convenient shopping experience.
                        </p>
                    </div>

                    {/* About Me */}
                    <nav aria-label="About">
                        <h3 className="footer__heading">About Me</h3>

                        <ul className="footer__links">
                            <li>
                                <Link to="/about">
                                    About Us <ArrowUpRight size={13} />
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    {/* Quick Links */}
                    <nav aria-label="Quick Links">
                        <h3 className="footer__heading">Quick Links</h3>

                        <ul className="footer__links">
                            <li>
                                <Link to="PrivacyPolicy">
                                    Privacy Policy <ArrowUpRight size={13} />
                                </Link>
                            </li>

                            <li>
                                <Link to="/Disclaimer">
                                    Disclaimer<ArrowUpRight size={13} />
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    {/* Contact */}
                    <div className="footer__contact-section">
                        <h3 className="footer__heading">Get in Touch</h3>

                        <div className="footer__contact-item">
                            <Mail size={18} />
                            <a href={`mailto:${CONTACT.email}`}>
                                {CONTACT.email}
                            </a>
                        </div>

                        <div className="footer__contact-item">
                            <MapPin size={18} />
                            <span>{CONTACT.location}</span>
                        </div>
                    </div>

                </div>

                {/* Copyright */}
                <div className="footer__bottom">
                    © {new Date().getFullYear()} NetMart. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
