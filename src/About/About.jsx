import React from "react";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        {/* Left: Heading + Paragraph */}
        <div className="about-text">
          <h1>About Me</h1>
          <p>
            I am a dedicated and innovative full-stack developer with a solid
            foundation in modern web technologies. I craft seamless, responsive
            user interfaces while architecting powerful and scalable backend
            systems that deliver exceptional performance.
          </p>
          <p>
            Driven by curiosity and a passion for problem-solving, I continuously
            explore emerging technologies and best practices. I actively contribute
            to open-source projects and enjoy collaborating with the developer
            community to create impactful digital experiences.
          </p>
        </div>

        {/* Right: Image */}
        <div className="about-image">
        <img src="https://cdn.dribbble.com/users/1364029/screenshots/16093268/media/68e82a7fb4904614a9066d6b540c14b2.gif"
 alt="Rasika" />
        </div>
      </div>

      {/* 4 Info Boxes */}
      <div className="about-stats">
        <div className="stat-box">
          <h3>0</h3>
          <p>Fresher</p>
        </div>
        <div className="stat-box">
          <h3>25+</h3>
          <p>Projects Completed</p>
        </div>
        <div className="stat-box">
          <h3>20+</h3>
          <p>Happy Clients</p>
        </div>
        <div className="stat-box">
          <h3>100%</h3>
          <p>Dedication</p>
        </div>
      </div>
    </section>
  );
}
