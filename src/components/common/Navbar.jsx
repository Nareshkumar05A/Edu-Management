import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleScrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="nav-container">
          {/* Logo */}
          <div className="logo">
            <Link to="/" className="logo-link">
              <span className="logo-text">EduManage</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="nav-links">
            <button className="nav-link" onClick={() => handleScrollToSection('features')}>
              Features
            </button>
            <button className="nav-link" onClick={() => handleScrollToSection('pricing')}>
              Pricing
            </button>
            <button className="nav-link" onClick={() => handleScrollToSection('reviews')}>
              Reviews
            </button>
            <button className="nav-link" onClick={() => handleScrollToSection('security')}>
              Security
            </button>
          </div>

          {/* Auth Buttons */}
          <div className="auth-buttons">
            <Link to="/login">
              <button className="btn btn-outline">Sign In</button>
            </Link>
            <Link to="/register">
              <button className="btn btn-primary">Get Started</button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-btn" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="menu-icon">☰</span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu">
            <button className="mobile-nav-link" onClick={() => handleScrollToSection('features')}>
              Features
            </button>
            <button className="mobile-nav-link" onClick={() => handleScrollToSection('pricing')}>
              Pricing
            </button>
            <button className="mobile-nav-link" onClick={() => handleScrollToSection('reviews')}>
              Reviews
            </button>
            <button className="mobile-nav-link" onClick={() => handleScrollToSection('security')}>
              Security
            </button>
            <div className="mobile-auth-buttons">
              <Link to="/login">
                <button className="btn btn-outline">Sign In</button>
              </Link>
              <Link to="/register">
                <button className="btn btn-primary">Get Started</button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;