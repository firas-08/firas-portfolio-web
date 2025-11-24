import React from 'react';
import '../styles/projects.css';

const ProjectCard = ({ project, onClick }) => {
  return (
    <div className="project-card" onClick={onClick}>
      <div className="project-header">
        <div className="project-icon">{project.icon}</div>
        <div className="project-badge">{project.category}</div>
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <div className="project-tags">
        {project.tags.map((tag, index) => (
          <span key={index} className="project-tag">{tag}</span>
        ))}
      </div>
      <div className="project-stats">
        <div className="stat">
          <span className="stat-icon">📊</span>
          <span className="stat-label">{project.techniques}</span>
        </div>
        <div className="stat">
          <span className="stat-icon">🎯</span>
          <span className="stat-label">{project.complexity}</span>
        </div>
      </div>
      <div className="project-footer">
          <span className="view-details">View Details →</span>
      </div>
    </div>
  );
};

export default ProjectCard;
