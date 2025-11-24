import React, { useEffect } from 'react';
import '../styles/projects.css';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <span>×</span>
        </button>
        
        <div className="modal-header">
          <div className="modal-icon">{project.icon}</div>
          <div>
            <h2 className="modal-title">{project.title}</h2>
            <p className="modal-subtitle">{project.institution} • {project.date}</p>
          </div>
        </div>

        <div className="modal-body">
          <section className="modal-section">
            <h3 className="section-title">
              <span className="section-icon">🎯</span>
              Project Overview
            </h3>
            <p className="section-content">{project.overview}</p>
          </section>

          <section className="modal-section">
            <h3 className="section-title">
              <span className="section-icon">🔬</span>
              Key Objectives
            </h3>
            <ul className="objectives-list">
              {project.objectives.map((obj, index) => (
                <li key={index} className="objective-item">
                  <span className="bullet">▸</span>
                  {obj}
                </li>
              ))}
            </ul>
          </section>

          <section className="modal-section">
            <h3 className="section-title">
              <span className="section-icon">🛠️</span>
              Techniques & Methods
            </h3>
            <div className="techniques-grid">
              {project.methods.map((method, index) => (
                <div key={index} className="technique-card">
                  <div className="technique-icon">{method.icon}</div>
                  <h4 className="technique-name">{method.name}</h4>
                  <p className="technique-desc">{method.description}</p>
                </div>
              ))}
            </div>
          </section>

          {project.visualizations && (
            <section className="modal-section">
              <h3 className="section-title">
                <span className="section-icon">📊</span>
                Key Visualizations & Insights
              </h3>
              <div className="visualizations-container">
                {project.visualizations.map((viz, index) => (
                  <div key={index} className="visualization-card">
                    <div className="viz-header">
                      {viz.image && <span className="viz-number">Figure</span>}
                      <h4 className="viz-title">{viz.title}</h4>
                    </div>
                    {viz.image && (
                      <div className="viz-image-container">
                        <img 
                          src={viz.image} 
                          alt={viz.title}
                          className="viz-image"
                        />
                      </div>
                    )}
                    <p className="viz-description">{viz.description}</p>
                    <div className="viz-insights">
                      <h5 className="insights-label">Key Insights:</h5>
                      <ul className="insights-list">
                        {viz.insights.map((insight, idx) => (
                          <li key={idx} className="insight-item">
                            <span className="insight-bullet">•</span>
                            {insight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="modal-section">
            <h3 className="section-title">
              <span className="section-icon">💡</span>
              Key Learnings
            </h3>
            <div className="learnings-grid">
              {project.learnings.map((learning, index) => (
                <div key={index} className="learning-card">
                  <div className="learning-number">{index + 1}</div>
                  <div className="learning-content">
                    <h4 className="learning-title">{learning.title}</h4>
                    <p className="learning-text">{learning.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="modal-section">
            <h3 className="section-title">
              <span className="section-icon">📈</span>
              Results & Impact
            </h3>
            <div className="results-container">
              {project.results.map((result, index) => (
                <div key={index} className="result-item">
                  <div className="result-icon">✓</div>
                  <p className="result-text">{result}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="modal-section">
            <h3 className="section-title">
              <span className="section-icon">🎓</span>
              Skills Demonstrated
            </h3>
            <div className="skills-tags">
              {project.skills.map((skill, index) => (
                <span key={index} className="skill-tag">{skill}</span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
