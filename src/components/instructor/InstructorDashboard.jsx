import React, { useState } from 'react';
import InstructorNavbar from './InstructorNavbar';
import CourseManagement from './CourseManagement';
import CreateCourse from './CreateCourse';
import AttendanceTracker from './AttendanceTracker';
import InstructorMessages from './InstructorMessages';
import '../student/Dashboard.css';

const InstructorDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const instructor = {
    name: 'Dr. Sarah Johnson',
    email: 'sarah@instructor.edu',
    role: 'instructor',
    avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=6c5ce7&color=fff',
    status: 'Verified Instructor',
    courses: 8,
    students: 245
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="dashboard-content">
            <div className="dashboard-header">
              <div>
                <h1 className="dashboard-title">Welcome, {instructor.name}!</h1>
                <p className="dashboard-subtitle">{instructor.status}</p>
              </div>
              <div className="instructor-badge">
                <span className="badge-icon">👨‍🏫</span>
                <span>Instructor</span>
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <h3>{instructor.courses}</h3>
                <p>Active Courses</p>
                <span className="stat-trend positive">+2 this month</span>
              </div>
              <div className="stat-card">
                <h3>{instructor.students}</h3>
                <p>Total Students</p>
                <span className="stat-trend positive">+15% growth</span>
              </div>
              <div className="stat-card">
                <h3>4.8</h3>
                <p>Average Rating</p>
                <span className="rating-stars">★★★★★</span>
              </div>
              <div className="stat-card">
                <h3>94%</h3>
                <p>Completion Rate</p>
                <span className="stat-trend positive">Excellent</span>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="quick-actions">
                <h2>Quick Actions</h2>
                <div className="action-grid">
                  <button className="action-card" onClick={() => setActiveTab('create-course')}>
                    <span className="action-icon">➕</span>
                    <h4>Create Course</h4>
                    <p>Start a new course</p>
                  </button>
                  <button className="action-card" onClick={() => setActiveTab('attendance')}>
                    <span className="action-icon">📋</span>
                    <h4>Take Attendance</h4>
                    <p>Mark today's attendance</p>
                  </button>
                  <button className="action-card">
                    <span className="action-icon">📝</span>
                    <h4>Grade Assignments</h4>
                    <p>12 pending to grade</p>
                  </button>
                  <button className="action-card">
                    <span className="action-icon">📊</span>
                    <h4>View Reports</h4>
                    <p>Student performance</p>
                  </button>
                </div>
              </div>

              <div className="recent-activity">
                <h2>Recent Activity</h2>
                <div className="activity-list">
                  <div className="activity-item">
                    <div className="activity-icon">📚</div>
                    <div className="activity-details">
                      <h4>New Course Created</h4>
                      <p>"Advanced Machine Learning" - 2 hours ago</p>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="activity-icon">👥</div>
                    <div className="activity-details">
                      <h4>12 New Students</h4>
                      <p>Joined "Web Development Basics" - 5 hours ago</p>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="activity-icon">💬</div>
                    <div className="activity-details">
                      <h4>New Messages</h4>
                      <p>5 unread messages from students - 1 day ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'courses':
        return <CourseManagement />;
      case 'create-course':
        return <CreateCourse />;
      case 'attendance':
        return <AttendanceTracker />;
      case 'messages':
        return <InstructorMessages />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <InstructorNavbar activeTab={activeTab} setActiveTab={setActiveTab} user={instructor} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
};

export default InstructorDashboard;