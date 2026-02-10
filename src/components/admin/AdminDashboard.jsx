import React, { useState } from 'react';
import AdminNavbar from './AdminNavbar';
import UserManagement from './UserManagement';
import StudentManagement from './StudentManagement';
import InstructorManagement from './InstructorManagement';
import '../student/Dashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const admin = {
    name: 'Admin User',
    email: 'admin@edumanage.com',
    role: 'admin',
    avatar: 'https://ui-avatars.com/api/?name=Admin+User&background=8b5cf6&color=fff'
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="dashboard-content">
            <div className="dashboard-header">
              <div>
                <h1 className="dashboard-title">Admin Dashboard</h1>
                <p className="dashboard-subtitle">System overview and administration</p>
              </div>
              <div className="admin-badge">
                <span className="badge-icon">🛡️</span>
                <span>System Administrator</span>
              </div>
            </div>

            <div className="admin-stats">
              <div className="stat-card">
                <div className="stat-header">
                  <h3>1,245</h3>
                  <span className="stat-change positive">↑ 12%</span>
                </div>
                <p>Total Users</p>
                <div className="stat-breakdown">
                  <span className="breakdown-item">
                    <span className="dot student"></span>
                    Students: 1,050
                  </span>
                  <span className="breakdown-item">
                    <span className="dot instructor"></span>
                    Instructors: 145
                  </span>
                  <span className="breakdown-item">
                    <span className="dot admin"></span>
                    Admins: 50
                  </span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-header">
                  <h3>89</h3>
                  <span className="stat-change positive">↑ 8%</span>
                </div>
                <p>Active Courses</p>
                <div className="stat-progress">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '75%' }}></div>
                  </div>
                  <span>75% enrollment rate</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-header">
                  <h3>98.5%</h3>
                  <span className="stat-change positive">↑ 2.3%</span>
                </div>
                <p>System Uptime</p>
                <div className="uptime-indicator">
                  <div className="uptime-dot active"></div>
                  <div className="uptime-dot active"></div>
                  <div className="uptime-dot active"></div>
                  <div className="uptime-dot active"></div>
                  <div className="uptime-dot inactive"></div>
                  <span>Last 30 days</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-header">
                  <h3>$45,670</h3>
                  <span className="stat-change positive">↑ 15%</span>
                </div>
                <p>Monthly Revenue</p>
                <div className="revenue-chart">
                  <div className="chart-bar" style={{ height: '80%' }}></div>
                  <div className="chart-bar" style={{ height: '65%' }}></div>
                  <div className="chart-bar" style={{ height: '90%' }}></div>
                  <div className="chart-bar" style={{ height: '75%' }}></div>
                </div>
              </div>
            </div>

            <div className="admin-grid">
              <div className="recent-activity">
                <div className="card-header">
                  <h3>Recent System Activity</h3>
                  <a href="#" className="view-all">View All →</a>
                </div>
                <div className="activity-list">
                  <div className="activity-item">
                    <div className="activity-icon warning">⚠️</div>
                    <div className="activity-details">
                      <h4>Server Load High</h4>
                      <p>CPU usage at 85% for 30 minutes</p>
                      <span className="activity-time">10 minutes ago</span>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="activity-icon success">✅</div>
                    <div className="activity-details">
                      <h4>Database Backup</h4>
                      <p>Nightly backup completed successfully</p>
                      <span className="activity-time">2 hours ago</span>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="activity-icon info">👤</div>
                    <div className="activity-details">
                      <h4>New Instructor Registered</h4>
                      <p>Dr. Sarah Johnson - Web Development</p>
                      <span className="activity-time">5 hours ago</span>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="activity-icon primary">📊</div>
                    <div className="activity-details">
                      <h4>Monthly Report Generated</h4>
                      <p>January 2024 performance report</p>
                      <span className="activity-time">1 day ago</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="system-health">
                <div className="card-header">
                  <h3>System Health</h3>
                  <span className="health-status good">All Systems Normal</span>
                </div>
                <div className="health-metrics">
                  <div className="metric">
                    <div className="metric-header">
                      <span className="metric-label">API Response Time</span>
                      <span className="metric-value">125ms</span>
                    </div>
                    <div className="metric-bar">
                      <div className="metric-fill" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  <div className="metric">
                    <div className="metric-header">
                      <span className="metric-label">Database Performance</span>
                      <span className="metric-value">98%</span>
                    </div>
                    <div className="metric-bar">
                      <div className="metric-fill" style={{ width: '98%' }}></div>
                    </div>
                  </div>
                  <div className="metric">
                    <div className="metric-header">
                      <span className="metric-label">Storage Usage</span>
                      <span className="metric-value">65%</span>
                    </div>
                    <div className="metric-bar">
                      <div className="metric-fill" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                  <div className="metric">
                    <div className="metric-header">
                      <span className="metric-label">Active Sessions</span>
                      <span className="metric-value">342</span>
                    </div>
                    <div className="metric-bar">
                      <div className="metric-fill" style={{ width: '68%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="quick-admin-actions">
              <h3>Quick Admin Actions</h3>
              <div className="admin-actions-grid">
                <button className="admin-action" onClick={() => setActiveTab('users')}>
                  <span className="action-icon">👥</span>
                  <span className="action-text">User Management</span>
                </button>
                <button className="admin-action">
                  <span className="action-icon">📊</span>
                  <span className="action-text">View Reports</span>
                </button>
                <button className="admin-action">
                  <span className="action-icon">⚙️</span>
                  <span className="action-text">System Settings</span>
                </button>
                <button className="admin-action">
                  <span className="action-icon">🔐</span>
                  <span className="action-text">Security Logs</span>
                </button>
                <button className="admin-action">
                  <span className="action-icon">📧</span>
                  <span className="action-text">Bulk Email</span>
                </button>
                <button className="admin-action">
                  <span className="action-icon">🔄</span>
                  <span className="action-text">Backup System</span>
                </button>
              </div>
            </div>
          </div>
        );
      case 'users':
        return <UserManagement />;
      case 'students':
        return <StudentManagement />;
      case 'instructors':
        return <InstructorManagement />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <AdminNavbar activeTab={activeTab} setActiveTab={setActiveTab} user={admin} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
};

export default AdminDashboard;