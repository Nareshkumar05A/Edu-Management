import React from 'react';
import { Link } from 'react-router-dom';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Complete course management for <span className="highlight">modern education</span>
            </h1>
            <p className="hero-description">
              Streamline your educational institution with our all-in-one platform. 
              From course creation to student tracking, we've got you covered.
            </p>
            <div className="hero-buttons">
              <Link to="/register">
                <button className="btn btn-primary btn-lg">
                  Start Free Trial
                </button>
              </Link>
              <button className="btn btn-outline btn-lg">
                View Demo
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <h3>500+</h3>
                <p>Institutions</p>
              </div>
              <div className="stat-item">
                <h3>50K+</h3>
                <p>Active Users</p>
              </div>
              <div className="stat-item">
                <h3>98%</h3>
                <p>Satisfaction Rate</p>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-placeholder">
              <div className="dashboard-preview">
                <div className="preview-header">
                  <div className="preview-dot" style={{backgroundColor: '#ff5f57'}}></div>
                  <div className="preview-dot" style={{backgroundColor: '#ffbd2e'}}></div>
                  <div className="preview-dot" style={{backgroundColor: '#28ca42'}}></div>
                </div>
                <div className="preview-content">
                  <div className="preview-sidebar"></div>
                  <div className="preview-main">
                    <div className="preview-chart"></div>
                    <div className="preview-cards">
                      <div className="preview-card"></div>
                      <div className="preview-card"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;