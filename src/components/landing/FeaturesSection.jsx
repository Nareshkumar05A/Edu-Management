import React, { useState } from 'react';
import './FeaturesSection.css';

const featuresData = [
  {
    id: 1,
    title: 'Course Management',
    description: 'Create, organize, and manage courses with modules, resources, and schedules all in one place.',
    icon: '📚'
  },
  {
    id: 2,
    title: 'Assignment System',
    description: 'Distribute, collect, and grade assignments digitally with plagiarism detection and feedback tools.',
    icon: '📝'
  },
  {
    id: 3,
    title: 'User Management',
    description: 'Manage students, instructors, and administrators with role-based permissions and profiles.',
    icon: '👥'
  },
  {
    id: 4,
    title: 'Analytics & Reports',
    description: 'Get insights with detailed analytics on student performance, engagement, and course effectiveness.',
    icon: '📊'
  },
  {
    id: 5,
    title: 'Attendance Tracking',
    description: 'Automated attendance tracking with QR codes, facial recognition, and real-time reporting.',
    icon: '📅'
  },
  {
    id: 6,
    title: 'Communication Hub',
    description: 'Integrated messaging, announcements, and discussion forums for seamless communication.',
    icon: '💬'
  },
  {
    id: 7,
    title: 'Document Verification',
    description: 'Secure document upload and verification system for certificates, IDs, and academic records.',
    icon: '🔐'
  },
  {
    id: 8,
    title: 'Smart Notifications',
    description: 'Customizable notifications for assignments, deadlines, announcements, and important updates.',
    icon: '🔔'
  }
];

const FeaturesSection = () => {
  const [activeFeature, setActiveFeature] = useState(1);

  return (
    <section id="features" className="features-section section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Everything You Need in <span className="highlight">One Platform</span>
          </h2>
          <p className="section-description">
            Powerful tools designed for educators, students, and administrators to enhance the learning experience.
          </p>
        </div>
        
        <div className="features-grid">
          {featuresData.map(feature => (
            <div 
              key={feature.id} 
              className={`feature-card ${activeFeature === feature.id ? 'active' : ''}`}
              onClick={() => setActiveFeature(feature.id)}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
        
        <div className="features-cta">
          <p>Ready to transform your educational institution?</p>
          <button className="btn btn-primary btn-lg">
            Explore All Features
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;