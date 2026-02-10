import React from 'react';
import './SecuritySection.css';

const SecuritySection = () => {
  const securityFeatures = [
    {
      icon: '🔐',
      title: 'End-to-End Encryption',
      description: 'All data is encrypted both in transit and at rest using AES-256 encryption.'
    },
    {
      icon: '📜',
      title: 'GDPR & FERPA Compliant',
      description: 'Fully compliant with data protection regulations including GDPR and FERPA.'
    },
    {
      icon: '🛡️',
      title: 'SOC 2 Type II Certified',
      description: 'Regular security audits and SOC 2 Type II certification ensure enterprise-grade security.'
    },
    {
      icon: '👁️',
      title: 'Role-Based Access Control',
      description: 'Granular permissions ensure users only access what they need.'
    },
    {
      icon: '📊',
      title: 'Audit Logging',
      description: 'Comprehensive audit logs for all system activities and data access.'
    },
    {
      icon: '🔒',
      title: 'Two-Factor Authentication',
      description: 'Mandatory 2FA for all administrative and instructor accounts.'
    }
  ];

  const complianceLogos = [
    { name: 'GDPR', icon: '📋' },
    { name: 'FERPA', icon: '🎓' },
    { name: 'SOC 2', icon: '🛡️' },
    { name: 'ISO 27001', icon: '🏆' }
  ];

  return (
    <section id="security" className="security-section section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Enterprise-Grade Security</h2>
          <p className="section-description">
            Your data's security is our top priority. We implement the highest standards 
            in data protection and privacy.
          </p>
        </div>

        <div className="security-features">
          {securityFeatures.map((feature, index) => (
            <div key={index} className="security-card">
              <div className="security-icon">{feature.icon}</div>
              <h3 className="security-title">{feature.title}</h3>
              <p className="security-description">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="compliance-section">
          <h3>Compliance & Certifications</h3>
          <div className="compliance-logos">
            {complianceLogos.map((logo, index) => (
              <div key={index} className="compliance-logo">
                <div className="logo-icon">{logo.icon}</div>
                <span className="logo-name">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="security-cta">
          <div className="cta-content">
            <h3>Ready to experience secure education management?</h3>
            <p>
              Schedule a personalized security demo with our experts to see how we protect your data.
            </p>
            <button className="btn btn-primary btn-lg">Request Security Demo</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;