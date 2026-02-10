import React from "react";
import "./Hero.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="orb">
        <div className="hero-content">
          <h1>Rasika</h1>
          <h2>FrontEnd Developer</h2>
          <h2>Java Full Stack Developer</h2>
          <div className="hero-buttons">
            <a href="#projects" className="btn primary">View My Work</a>
            <a href="/Rasika_Resume.pdf" download className="btn secondary">Download Resume</a>
          </div>
        </div>
      </div>
      <div className="social-icons">
        <a href="https://github.com/Rasikanagarajan/Rasikanagarajan" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
        <a href="https://www.linkedin.com/in/rasika-nagarajan-449b08311" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
        <a href="mailto:rasikangarajansanthi@gmail.com" target="_blank" rel="noopener noreferrer"><FaEnvelope /></a>
      </div>
    </section>
  );
}
