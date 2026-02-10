import React from "react";
import "./Education.css";

export default function Education() {
  return (
    <section id="education" className="education-section">
      <h2 className="education-title">Education</h2>

      <div className="education-container">

        {/* College Education */}
        <div className="education-card">
          <h3>Bachelor of Science (B.Sc IT)</h3>
          <p className="institution">PKR Arts College For Women</p>
          <p className="duration">2022 - 2025</p>
          <p className="description">
            Completed B.Sc IT, focused on core IT subjects, software development, and IoT projects.
          </p>
          <p className="project">
            <strong>Project:</strong> Alcohol Detection and Engine Locking System
          </p>
        </div>

        {/* Training / Course */}
        <div className="education-card">
          <h3>Java Full Stack Developer Course</h3>
          <p className="institution">IDM Tech Park</p>
          <p className="duration">Ongoing</p>
          <p className="description">
            Currently learning Java, Spring Boot, ReactJS, and full-stack development.
          </p>
        </div>

      </div>
    </section>
  );
}
