
import React from "react";
import {
  FaGithub,
  FaYoutube,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa6";

const links = [
  {
    name: "GitHub",
    url: "https://github.com/ayushshukladev",
    Icon: FaGithub,
    type: "github",
  },
  {
    name: "YouTube",
    url: "#",
    Icon: FaYoutube,
    type: "youtube",
  },
  {
    name: "LinkedIn",
    url: "#",
    Icon: FaLinkedin,
    type: "linkedin",
  },
  {
    name: "Instagram",
    url: "#",
    Icon: FaInstagram,
    type: "instagram",
  },
];

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap');

.about-page {
    font-family: 'Outfit', sans-serif;
    background: #09090b;
    color: #a1a1aa;
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 40px 16px;
    box-sizing: border-box;
}

.about-card {
    width: 100%;
    max-width: 900px;
    box-sizing: border-box;
    background: linear-gradient(145deg, #18181b, #111113);
    border: 1px solid #27272a;
    border-radius: 24px;
    padding: 55px 30px;
    text-align: center;
    box-shadow: 0 20px 60px rgba(0,0,0,0.35);
}

/* Center Logo */

.about-avatar-wrapper {
    width: 190px;
    height: 190px;
    margin: 0 auto 25px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
    background: #09090b;
    border: 2px solid #f97316;
    overflow: hidden;
    box-shadow:
        0 0 15px rgba(249,115,22,0.35),
        0 0 40px rgba(249,115,22,0.15);
    transition: all 0.3s ease;
}

.about-avatar-wrapper:hover {
    transform: scale(1.06);
    box-shadow:
        0 0 25px rgba(249,115,22,0.6),
        0 0 55px rgba(249,115,22,0.2);
}

.about-avatar {
    width: 100%;
    height: 100%;
    object-fit: contain;
    padding: 12px;
    box-sizing: border-box;
    border-radius: 50%;
}

/* Heading */

.about-card h1 {
    color: #f4f4f5;
    font-size: 2.7rem;
    font-weight: 800;
    margin: 15px 0 8px;
    letter-spacing: -1px;
}

.about-card h2 {
    color: #f97316;
    font-size: 1.35rem;
    font-weight: 600;
    margin: 8px 0 0;
}

.about-bio {
    max-width: 620px;
    margin: 22px auto 38px;
    font-size: 1.08rem;
    line-height: 1.9;
    color: #a1a1aa;
}

.about-bio strong {
    color: #e4e4e7;
    display: block;
    margin-bottom: 5px;
    font-size: 1.15rem;
}

/* Social Media */

.about-links {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 18px;
    max-width: 650px;
    margin: 0 auto;
}

.about-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    padding: 13px 23px;
    color: var(--color);
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 10px;
    text-decoration: none;
    font-size: 0.95rem;
    font-weight: 600;
    transition: all 0.25s ease;
}

.about-btn:hover,
.about-btn:focus-visible {
    transform: translateY(-5px);
    box-shadow: 0 8px 22px rgba(0,0,0,0.35);
    outline: none;
}

/* Individual Brand Colors */

.about-btn.github {
    --color: #e4e4e7;
    --bg: #27272a;
    --border: #52525b;
}

.about-btn.youtube {
    --color: #ef4444;
    --bg: #3f1d20;
    --border: #dc2626;
}

.about-btn.linkedin {
    --color: #60a5fa;
    --bg: #1c2a47;
    --border: #3b82f6;
}

.about-btn.instagram {
    --color: #ec4899;
    --bg: #3b1a31;
    --border: #db2777;
}

/* Responsive Design */

@media (max-width: 600px) {
    .about-card {
        padding: 40px 18px;
    }

    .about-avatar-wrapper {
        width: 145px;
        height: 145px;
    }

    .about-card h1 {
        font-size: 2.1rem;
    }

    .about-card h2 {
        font-size: 1.05rem;
    }

    .about-bio {
        font-size: 0.98rem;
    }

    .about-links {
        gap: 12px;
    }

    .about-btn {
        padding: 11px 16px;
        font-size: 0.88rem;
    }
}
`;

export default function AboutMe() {
  return (
    <div className="about-page">
      <style>{styles}</style>

      <main className="about-card">

        {/* Center NetMart Logo */}
        <div className="about-avatar-wrapper">
          <img
            className="about-avatar"
            src="/my_img.jpg"
            alt="Ayush Shukla"
          />
        </div>

        {/* About Heading */}
        <h1>About Me</h1>

        <h2>
          Ayush Shukla (@ayushshukladev)
        </h2>

        {/* About Description */}
        <p className="about-bio">
          <strong>
            Let's learn and build together!
          </strong>

          I'm an MCA student at Chandigarh University,
          working towards becoming a software engineer.
          I enjoy learning new technologies, building
          projects, and exploring creative ideas through code.
        </p>

        {/* Social Media Links */}
        <nav
          className="about-links"
          aria-label="Social media profiles"
        >
          {links.map(({ name, url, Icon, type }) => (
            <a
              key={name}
              className={`about-btn ${type}`}
              href={url}
              target={url === "#" ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={name}
            >
              <Icon size={19} aria-hidden="true" />
              <span>{name}</span>
            </a>
          ))}
        </nav>

      </main>
    </div>
  );
}
