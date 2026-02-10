import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../student/Navbar.css';

const InstructorNavbar = ({ activeTab, setActiveTab, user }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'courses', label: 'Course Management', icon: '📚' },
    { id: 'create-course', label: 'Create Course', icon: '➕' },
    { id: 'attendance', label: 'Attendance', icon: '📅' },
    { id: 'messages', label: 'Messages', icon: '💬' },
    { id: 'grades', label: 'Gradebook', icon: '📝' },
    { id: 'analytics', label: 'Analytics', icon: '📈' }
  ];

  return (
    <nav className="dashboard-navbar">
      <div className="nav-header">
        <div className="nav-logo">
          <span className="logo-text">EduManage</span>
          <span className="logo-badge" style={{background: '#6c5ce7'}}>Instructor</span>
        </div>
      </div>
      
      <div className="nav-menu">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </div>
      
      <div className="nav-footer">
        <div className="user-profile">
          <img src={user.avatar} alt={user.name} className="user-avatar" />
          <div className="user-info">
            <h4>{user.name}</h4>
            <p>{user.email}</p>
            <span className="verification-status verified">✓ Verified</span>
          </div>
        </div>
        <button className="btn btn-outline logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default InstructorNavbar;