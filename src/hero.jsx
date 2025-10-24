import React from "react";
import { Link } from "react-scroll";
import "./hero.css";
import { Typewriter } from "react-simple-typewriter";

export default function Hero() {
  return (
    <section className="hero-section" id="hero">
      <div className="hero-container">
        {/* Left: Text */}
        <div className="hero-text">
          <div className="hero-greeting" style={{ fontSize: "3rem", fontWeight: "bold", color: "#e11d48", marginBottom: "24px" }}>
            <span>Hello, I'm</span>
          </div>
          <div className="hero-title" style={{ fontSize: "5rem", fontWeight: "900", marginBottom: "36px", lineHeight: "1.1" }}>
            <Typewriter
              words={['Farhia Abdi ', 'Web Developer', 'Designer']}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={60}
              delaySpeed={1200}
            />
          </div>
          <p className="hero-desc" style={{ fontSize: "1.5rem", color: "#d1d5db", marginBottom: "36px" }}>
            hello, My name is farhia abdi . im front-end web developer. I create beautiful and functional websites.
          </p>
          <div className="hero-buttons">
          <Link to="contact" smooth={true} duration={500}>
            <button className="hire-btn">contact me</button>
          </Link>          </div>
        </div>
        {/* Right: Image */}
        <div className="hero-image">
          <img
            src=" ./src/image.png"
            alt="Profile"
            className="profile-img"
            style={{ width: "600px", height: "80vh", objectFit: "cover", boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}
          />
        </div>
      </div>
    </section>
  );
}