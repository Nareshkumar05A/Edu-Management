import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // For demo purposes - in real app, this would be API call
    if (formData.email && formData.password) {
      // Simulate different user roles based on email
      let role = 'student';
      if (formData.email.includes('admin')) role = 'admin';
      if (formData.email.includes('instructor')) role = 'instructor';
      
      // Store auth data (temporary)
      localStorage.setItem('token', 'demo-token-' + Date.now());
      localStorage.setItem('userRole', role);
      localStorage.setItem('userEmail', formData.email);
      
      // Redirect based on role
      switch(role) {
        case 'admin':
          navigate('/admin-dashboard');
          break;
        case 'instructor':
          navigate('/instructor-dashboard');
          break;
        default:
          navigate('/student-dashboard');
      }
      
      alert('Login successful!');
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Sign in to your EduManage account</p>
        </div>
        
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              placeholder="you@example.com"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Password *</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your password"
              required
            />
          </div>
          
          <div className="form-options">
            <div className="checkbox-group">
              <input
                type="checkbox"
                id="rememberMe"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              <label htmlFor="rememberMe">Remember me</label>
            </div>
            
            <Link to="/forgot-password" className="forgot-password">
              Forgot password?
            </Link>
          </div>
          
          <button type="submit" className="btn btn-primary btn-block">
            Sign In
          </button>
          
          <div className="divider">
            <span>Or continue with</span>
          </div>
          
          <div className="social-login">
            <button type="button" className="social-btn google">
              <span>Google</span>
            </button>
            <button type="button" className="social-btn microsoft">
              <span>Microsoft</span>
            </button>
          </div>
        </form>
        
        <div className="auth-footer">
          <p>
            Don't have an account? <Link to="/register">Sign Up</Link>
          </p>
          <div className="demo-credentials">
            <p className="text-muted">Demo Accounts:</p>
            <p>Student: student@demo.com / anypassword</p>
            <p>Instructor: instructor@demo.com / anypassword</p>
            <p>Admin: admin@demo.com / anypassword</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;