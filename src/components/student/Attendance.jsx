import React, { useState } from 'react';
import './Dashboard.css';

const Attendance = () => {
  const [attendanceData] = useState([
    {
      course: 'Web Development Fundamentals',
      totalClasses: 30,
      attended: 28,
      percentage: 93.3,
      status: 'Excellent',
      recent: ['P', 'P', 'P', 'A', 'P', 'P'] // P = Present, A = Absent
    },
    {
      course: 'Data Structures & Algorithms',
      totalClasses: 35,
      attended: 30,
      percentage: 85.7,
      status: 'Good',
      recent: ['P', 'P', 'A', 'P', 'P', 'P']
    },
    {
      course: 'Machine Learning Basics',
      totalClasses: 25,
      attended: 22,
      percentage: 88.0,
      status: 'Good',
      recent: ['P', 'P', 'P', 'P', 'A', 'P']
    },
    {
      course: 'Digital Marketing Strategy',
      totalClasses: 20,
      attended: 20,
      percentage: 100.0,
      status: 'Perfect',
      recent: ['P', 'P', 'P', 'P', 'P', 'P']
    },
    {
      course: 'Mobile App Development',
      totalClasses: 28,
      attended: 25,
      percentage: 89.3,
      status: 'Good',
      recent: ['P', 'A', 'P', 'P', 'P', 'P']
    }
  ]);

  const getStatusColor = (percentage) => {
    if (percentage >= 95) return '#10b981';
    if (percentage >= 85) return '#3b82f6';
    if (percentage >= 75) return '#f59e0b';
    return '#ef4444';
  };

  const getStatusText = (percentage) => {
    if (percentage >= 95) return 'Excellent';
    if (percentage >= 85) return 'Good';
    if (percentage >= 75) return 'Fair';
    return 'Needs Improvement';
  };

  const today = new Date();
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(today.getDate() - (29 - i));
    return date;
  });

  const mockDailyAttendance = last30Days.map(date => ({
    date,
    status: Math.random() > 0.15 ? 'present' : 'absent'
  }));

  return (
    <div className="dashboard-content">
      <div className="card-header">
        <h1>Attendance Tracking</h1>
        <div className="overall-attendance">
          <div className="attendance-summary">
            <span className="summary-label">Overall Attendance</span>
            <span className="summary-value">89.2%</span>
          </div>
        </div>
      </div>

      <div className="attendance-cards">
        {attendanceData.map((course, index) => (
          <div key={index} className="attendance-card">
            <div className="attendance-card-header">
              <h3 className="course-name">{course.course}</h3>
              <span 
                className="attendance-status"
                style={{ color: getStatusColor(course.percentage) }}
              >
                {getStatusText(course.percentage)}
              </span>
            </div>
            
            <div className="attendance-stats">
              <div className="stat-item">
                <span className="stat-value">{course.attended}/{course.totalClasses}</span>
                <span className="stat-label">Classes Attended</span>
              </div>
              <div className="stat-item">
                <span 
                  className="stat-value" 
                  style={{ color: getStatusColor(course.percentage) }}
                >
                  {course.percentage.toFixed(1)}%
                </span>
                <span className="stat-label">Attendance Rate</span>
              </div>
            </div>
            
            <div className="recent-attendance">
              <h4>Recent Classes</h4>
              <div className="attendance-dots">
                {course.recent.map((status, idx) => (
                  <div 
                    key={idx} 
                    className={`attendance-dot ${status === 'P' ? 'present' : 'absent'}`}
                    title={status === 'P' ? 'Present' : 'Absent'}
                  >
                    {status === 'P' ? '✓' : '✗'}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="attendance-progress">
              <div className="progress-label">
                <span>Attendance Progress</span>
                <span>{course.percentage.toFixed(1)}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ 
                    width: `${course.percentage}%`,
                    backgroundColor: getStatusColor(course.percentage)
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '40px' }}>
        <h3>30-Day Attendance Calendar</h3>
        <div className="attendance-calendar">
          <div className="calendar-header">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>
          <div className="calendar-grid">
            {mockDailyAttendance.map((day, index) => {
              const dayOfWeek = day.date.getDay();
              const isToday = day.date.toDateString() === today.toDateString();
              
              return (
                <div 
                  key={index} 
                  className={`calendar-day-cell ${day.status} ${isToday ? 'today' : ''}`}
                  style={{ gridColumnStart: index === 0 ? dayOfWeek + 1 : 'auto' }}
                >
                  <span className="day-number">{day.date.getDate()}</span>
                  <span className={`day-status ${day.status}`}>
                    {day.status === 'present' ? '✓' : '✗'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="calendar-legend" style={{ marginTop: '30px' }}>
          <div className="legend-item">
            <span className="legend-color present"></span>
            <span>Present</span>
          </div>
          <div className="legend-item">
            <span className="legend-color absent"></span>
            <span>Absent</span>
          </div>
          <div className="legend-item">
            <span className="legend-color today"></span>
            <span>Today</span>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: '40px' }}>
        <h3>Attendance Trends & Insights</h3>
        <div className="insights-grid">
          <div className="insight-card">
            <div className="insight-icon">📊</div>
            <h4>Best Attendance</h4>
            <p className="insight-value">Digital Marketing (100%)</p>
          </div>
          <div className="insight-card">
            <div className="insight-icon">📈</div>
            <h4>Improvement Needed</h4>
            <p className="insight-value">Data Structures (85.7%)</p>
          </div>
          <div className="insight-card">
            <div className="insight-icon">🎯</div>
            <h4>Target</h4>
            <p className="insight-value">95% Overall</p>
          </div>
          <div className="insight-card">
            <div className="insight-icon">📅</div>
            <h4>Next Class</h4>
            <p className="insight-value">Tomorrow, 10:00 AM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;