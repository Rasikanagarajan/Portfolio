import React, { useState } from "react";
import "./Certificates.css";

const certificateData = [
  {
    title: "Fundamentals of Robotics and Autonomous Bot Building",
    provider: "Robotics Club, Kongu Engineering College",
    date: "21 Feb 2024 - 23 Feb 2024",
  },
  {
    title: "Computer Fundamentals & Office Automation (B Grade)",
    provider: "PKR Arts College for Women",
    date: "2022 - 2023",
  },
  {
    title: "Tally with GST (Non-credit Course)",
    provider: "PKR Arts College for Women",
    date: "2022 - 2023",
  },
  {
    title: "Science Exhibition: Alcohol Detection & Engine Locking System",
    provider: "PKR Arts College for Women",
    date: "2023 - 2024",
  },
  {
    title: "Fundamentals of Oracle",
    provider: "PKR Arts College for Women",
    date: "2023 - 2024",
  },
  {
    title: "Project Leader Conclave (Organized by CS Dept)",
    provider: "PKR Arts College for Women",
    date: "23 Dec 2024",
  },
  {
    title: "Quiz Competition - Inter College Technical Meet",
    provider: "Gobi Arts & Science College",
    date: "25 Sep 2025",
  },
];

export default function Certificates() {
  const [viewAll, setViewAll] = useState(false);

  let displayedCertificates = [];
  if (viewAll) {
    displayedCertificates = certificateData;
  } else {
    displayedCertificates = certificateData.slice(0, 3);
  }

  return (
    <section id="certificates" className="certificates-section">
      <h2>Certificates</h2>
      <div className="certificate-list">
        {displayedCertificates.map((cert, index) => (
          <div key={index} className="certificate-card">
            <h3>{cert.title}</h3>
            <p><strong>{cert.provider}</strong></p>
            <li>{cert.date}</li>
          </div>
        ))}
      </div>

      {!viewAll && certificateData.length > 3 && (
        <div className="view-more-wrapper">
          <button onClick={() => setViewAll(true)} className="view-more-btn">
            View More
          </button>
        </div>
      )}
    </section>
  );
}
