import React, { useState } from "react";
import "./Project.css";

const projectsData = [
  { id: 1, title: "Juice Webpage (GSAP)", description: "A creative landing page for juice products with smooth GSAP animations.", category: "GSAP", icon: "🥤", link:"https://gsapjuicenetlify.netlify.app/" },
  { id: 2, title: "Choco Webpage (GSAP)", description: "Animated chocolate brand webpage using GSAP for smooth effects.", category: "GSAP", icon: "🍫", link:"https://gsapchoc.netlify.app/" },
  { id: 3, title: "Contract Service Template", description: "Basic responsive HTML/CSS/JS templates for websites.", category: "Frontend", icon: "🛠️", link:"https://templatesnetlify.netlify.app/" },
  { id: 4, title: "React Form Application", description: "Dynamic form application built with React for user inputs and validation.", category: "React", icon: "📝", link:"https://studentformdetails.netlify.app/" },
  { id: 5, title: "Todo List App", description: "Simple todo list app with add, delete, and complete task features.", category: "Frontend", icon: "✅", link:"https://todonetlify1.netlify.app/" },
  { id: 6, title: "Quiz Game", description: "Fun quiz game with multiple-choice questions and score tracking.", category: "Frontend", icon: "🎮" },
  { id: 7, title: "Digital Clock", description: "Real-time digital clock showing current time with stylish UI.", category: "Frontend", icon: "⏰" },
  { id: 8, title: "Calculator", description: "Functional calculator with basic arithmetic operations.", category: "Frontend", icon: "🧮" },
  { id: 9, title: "Odd or Even Checker", description: "Takes a number input and checks if it is odd or even.", category: "Frontend", icon: "🔢" },
  { id: 10, title: "Click & Delete Event", description: "Interactive app where users can click and remove items dynamically.", category: "Frontend", icon: "🖱️" },
  { id: 11, title: "Cake Shop Webpage", description: "Beautiful cake shop website template built with HTML and CSS.", category: "Frontend", icon: "🎂" },
  { id: 12, title: "Form Validation", description: "Form validation project to check email, password, and required fields.", category: "Frontend", icon: "✔️" },
  { id: 13, title: "Count Game", description: "A fun count game to increase/decrease numbers interactively.", category: "Frontend", icon: "🎲" },
  { id: 14, title: "Counter App", description: "Interactive counter with increment, decrement, and reset buttons.", category: "Frontend", icon: "🔄" },
];

export default function Project() {
  const filters = ["Frontend", "React", "GSAP"];
  const [activeFilter, setActiveFilter] = useState("Frontend");
  const [viewAll, setViewAll] = useState(false);

  const filteredProjects = projectsData.filter(p => p.category === activeFilter);

  let displayedProjects = [];
  if (viewAll) {
    displayedProjects = filteredProjects;
  } else {
    displayedProjects = filteredProjects.slice(0, 2);
  }

  return (
    <section id="projects" className="projects-section">
      <h2 className="projects-title">My Projects</h2>

      <div className="project-filters">
        {filters.map((filter, idx) => (
          <button
            key={idx}
            className={activeFilter === filter ? "active" : ""}
            onClick={() => {
              setActiveFilter(filter);
              setViewAll(false); 
            }}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {displayedProjects.map(project => (
          <div className="project-card" key={project.id}>
            <div className="project-icon">{project.icon}</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.link && (
              <a href={project.link}>
                View Project
              </a>
            )}
          </div>
        ))}
      </div>

      {!viewAll && (
        <div className="view-more-wrapper">
          <button className="view-more-btn" onClick={() => setViewAll(true)}>
            View More
          </button>
        </div>
      )}
      {/* {!viewAll && filteredProjects.length > 2 && (
  <div className="view-more-wrapper">
    <button className="view-more-btn" onClick={() => setViewAll(true)}>
      View More
    </button>
  </div>
)} */}

    </section>
  );
}
