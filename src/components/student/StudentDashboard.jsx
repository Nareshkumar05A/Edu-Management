import React, { useState } from 'react';
import StudentNavbar from './StudentNavbar';
import MyCourses from './MyCourses';
import Assignments from './Assignments';
import Grades from './Grades';
import Attendance from './Attendance';
import './Dashboard.css';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const user = {
    name: 'John Doe',
    email: 'john@student.edu',
    role: 'student',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=4a6bff&color=fff'
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="dashboard-content">
            <h1 className="dashboard-title">Welcome back, {user.name}!</h1>
            <p className="dashboard-subtitle">Here's what's happening with your courses today.</p>
            
            <div className="stats-grid">
              <div className="stat-card">
                <h3>5</h3>
                <p>Active Courses</p>
              </div>
              <div className="stat-card">
                <h3>3</h3>
                <p>Pending Assignments</p>
              </div>
              <div className="stat-card">
                <h3>92%</h3>
                <p>Attendance</p>
              </div>
              <div className="stat-card">
                <h3>A-</h3>
                <p>Average Grade</p>
              </div>
            </div>
            
            <div className="upcoming-section">
              <h2>Upcoming Deadlines</h2>
              <div className="upcoming-list">
                <div className="upcoming-item">
                  <div className="upcoming-icon">📝</div>
                  <div className="upcoming-details">
                    <h4>Math Assignment</h4>
                    <p>Due: Tomorrow, 11:59 PM</p>
                  </div>
                  <span className="upcoming-status urgent">Urgent</span>
                </div>
                <div className="upcoming-item">
                  <div className="upcoming-icon">📚</div>
                  <div className="upcoming-details">
                    <h4>Science Quiz</h4>
                    <p>Due: In 3 days</p>
                  </div>
                  <span className="upcoming-status upcoming">Upcoming</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'courses':
        return <MyCourses />;
      case 'assignments':
        return <Assignments />;
      case 'grades':
        return <Grades />;
      case 'attendance':
        return <Attendance />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <StudentNavbar activeTab={activeTab} setActiveTab={setActiveTab} user={user} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
};

export default StudentDashboard;