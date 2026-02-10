import React from 'react';
import './Skill.css';

export default function Skill() {
  const skills = [
    { name: 'HTML', level: '95%', color: '#E44D26' },
    { name: 'CSS', level: '90%', color: '#264DE4' },
    { name: 'Bootstrap', level: '85%', color: '#563d7c' },
    { name: 'React.js', level: '92%', color: '#61DAFB' },
    { name: 'GSAP', level: '75%', color: '#88CE02' },
    { name: 'Tailwind CSS', level: '88%', color: '#38BDF8' },
    { name: 'SQL', level: '80%', color: '#f29111' },
  ];

  const technologies = [
    'React.js', 'GSAP', 'Tailwind CSS', 'Bootstrap', 'SpringBoot',
    'Java', 'SQL', 'HTML'
  ];

  const whatIBring = [
    '⚡ Clean, maintainable, and scalable code',
    '🚀 Performance-optimized and fast-loading web apps',
    '🎨 Pixel-perfect, responsive, and modern UI design',
    '🧠 Strong knowledge of JavaScript frameworks (React, GSAP, etc.)',
    '🛠️ Smooth API integration & collaboration with backend systems'
  ];

  return (
    <section id='skills' className="skills-section">
      <h2 className="skills-title">Skills & Expertise</h2>

      <div className="skills-content">
        {/* Left side - skill bars */}
        <div className="technical-proficiency">
          <h3 className="left-title">Technical Proficiency</h3>
          {skills.map((skill, index) => (
            <div className="skill-bar" key={index}>
              <div className="skill-name">
                <span>{skill.name}</span>
                <span>{skill.level}</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: skill.level, backgroundColor: skill.color }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Right side - technologies + What I Bring */}
        <div className="tech-logo-grid">
          <h3 className="tech-title">Technologies</h3>
          <div className="tech-items">
            {technologies.map((tech, index) => (
              <div className="tech-logo-item" key={index}>
                {tech}
              </div>
            ))}
          </div>

          <div className="what-i-bring">
            <h3>What I Bring</h3>
            <ul>
              {whatIBring.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
