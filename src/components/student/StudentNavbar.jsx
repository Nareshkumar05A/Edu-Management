import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const StudentNavbar = ({ activeTab, setActiveTab, user }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'courses', label: 'Courses', icon: '📚' },
    { id: 'assignments', label: 'Assignments', icon: '📝' },
    { id: 'grades', label: 'Grades', icon: '⭐' },
    { id: 'attendance', label: 'Attendance', icon: '📅' },
    { id: 'messages', label: 'Messages', icon: '💬' }
  ];

  return (
    <nav className="dashboard-navbar">
      <div className="nav-header">
        <div className="nav-logo">
          <span className="logo-text">EduManage</span>
          <span className="logo-badge">Student</span>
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
          </div>
        </div>
        <button className="btn btn-outline logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default StudentNavbar;