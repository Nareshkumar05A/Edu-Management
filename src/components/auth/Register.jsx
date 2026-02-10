import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobileNumber: '',
    userType: 'student',
    highestDegree: '',
    experience: '',
    linkedInProfile: '',
    otherProfile: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    
    // Save user data to localStorage (temporary solution)
    const userData = {
      ...formData,
      id: Date.now(),
      registeredAt: new Date().toISOString()
    };
    
    localStorage.setItem('tempUserData', JSON.stringify(userData));
    
    // If instructor, go to certification page
    if (formData.userType === 'instructor') {
      navigate('/instructor-certification');
    } else {
      // For student/others, go to login
      alert('Registration successful! Please login.');
      navigate('/login');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h2>Create Your Account</h2>
          <p>Join EduManage and transform your educational experience</p>
        </div>
        
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>First Name *</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Last Name *</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Email Address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Mobile Number *</label>
            <input
              type="tel"
              name="mobileNumber"
              value={formData.mobileNumber}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>
          
          <div className="form-group">
            <label>I am a *</label>
            <select 
              name="userType" 
              value={formData.userType} 
              onChange={handleChange}
              className="form-control"
            >
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
              <option value="parent">Parent</option>
              <option value="administrator">Administrator</option>
            </select>
          </div>
          
          {formData.userType === 'instructor' && (
            <>
              <div className="form-group">
                <label>Highest Degree *</label>
                <select 
                  name="highestDegree" 
                  value={formData.highestDegree} 
                  onChange={handleChange}
                  className="form-control"
                >
                  <option value="">Select Degree</option>
                  <option value="phd">PhD</option>
                  <option value="masters">Masters</option>
                  <option value="bachelors">Bachelors</option>
                  <option value="diploma">Diploma</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Years of Experience *</label>
                <input
                  type="number"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="form-control"
                  min="0"
                  max="50"
                />
              </div>
              
              <div className="form-group">
                <label>LinkedIn Profile URL</label>
                <input
                  type="url"
                  name="linkedInProfile"
                  value={formData.linkedInProfile}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>
              
              <div className="form-group">
                <label>Other Professional Profile</label>
                <input
                  type="url"
                  name="otherProfile"
                  value={formData.otherProfile}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="https://yourportfolio.com"
                />
              </div>
            </>
          )}
          
          <div className="form-row">
            <div className="form-group">
              <label>Password *</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="form-control"
                required
                minLength="6"
              />
            </div>
            
            <div className="form-group">
              <label>Confirm Password *</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="form-control"
                required
                minLength="6"
              />
            </div>
          </div>
          
          <div className="form-group checkbox-group">
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms">
              I agree to the Terms of Service and Privacy Policy
            </label>
          </div>
          
          <button type="submit" className="btn btn-primary btn-block">
            Create Account
          </button>
        </form>
        
        <div className="auth-footer">
          <p>
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
          <p className="text-muted">
            By registering, you agree to our terms and conditions
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;