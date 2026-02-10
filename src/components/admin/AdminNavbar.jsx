import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../student/Navbar.css';

const AdminNavbar = ({ activeTab, setActiveTab, user }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'users', label: 'User Management', icon: '👥' },
    { id: 'students', label: 'Student Management', icon: '👨‍🎓' },
    { id: 'instructors', label: 'Instructor Management', icon: '👨‍🏫' },
    { id: 'courses', label: 'Course Management', icon: '📚' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'settings', label: 'System Settings', icon: '⚙️' },
    { id: 'logs', label: 'Security Logs', icon: '🔐' }
  ];

  return (
    <nav className="dashboard-navbar">
      <div className="nav-header">
        <div className="nav-logo">
          <span className="logo-text">EduManage</span>
          <span className="logo-badge" style={{background: '#8b5cf6'}}>Admin</span>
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
            <span className="verification-status admin">System Admin</span>
          </div>
        </div>
        <button className="btn btn-outline logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default AdminNavbar;