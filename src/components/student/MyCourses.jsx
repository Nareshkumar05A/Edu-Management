import React from 'react';
import './Dashboard.css';

const MyCourses = () => {
  const courses = [
    {
      id: 1,
      title: 'Web Development Fundamentals',
      instructor: 'Prof. Sarah Johnson',
      progress: 75,
      lessons: 12,
      students: 45,
      color: '#4a6bff'
    },
    {
      id: 2,
      title: 'Data Structures & Algorithms',
      instructor: 'Dr. Michael Chen',
      progress: 40,
      lessons: 18,
      students: 32,
      color: '#10b981'
    },
    {
      id: 3,
      title: 'Machine Learning Basics',
      instructor: 'Dr. Emily Parker',
      progress: 20,
      lessons: 15,
      students: 28,
      color: '#8b5cf6'
    },
    {
      id: 4,
      title: 'Digital Marketing Strategy',
      instructor: 'Mr. David Wilson',
      progress: 90,
      lessons: 10,
      students: 56,
      color: '#f59e0b'
    },
    {
      id: 5,
      title: 'Mobile App Development',
      instructor: 'Ms. Lisa Anderson',
      progress: 60,
      lessons: 14,
      students: 38,
      color: '#ef4444'
    },
    {
      id: 6,
      title: 'Business Analytics',
      instructor: 'Prof. Robert Brown',
      progress: 30,
      lessons: 16,
      students: 42,
      color: '#06b6d4'
    }
  ];

  return (
    <div className="dashboard-content">
      <div className="card-header">
        <h1>My Courses</h1>
        <a href="#" className="view-all">View All →</a>
      </div>
      
      <div className="courses-grid">
        {courses.map(course => (
          <div key={course.id} className="course-card">
            <div 
              className="course-banner" 
              style={{ background: `linear-gradient(135deg, ${course.color}, ${course.color}99)` }}
            >
              <span className="course-code">{course.id}</span>
            </div>
            <div className="course-content">
              <h3 className="course-title">{course.title}</h3>
              <p className="course-instructor">👨‍🏫 {course.instructor}</p>
              
              <div className="course-stats">
                <div className="stat">
                  <span className="stat-value">{course.lessons}</span>
                  <span className="stat-label">Lessons</span>
                </div>
                <div className="stat">
                  <span className="stat-value">{course.students}</span>
                  <span className="stat-label">Students</span>
                </div>
              </div>
              
              <div className="course-progress">
                <div className="progress-label">
                  <span>Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>
              
              <button className="btn btn-primary btn-sm" style={{ marginTop: '20px', width: '100%' }}>
                {course.progress === 100 ? 'View Certificate' : 'Continue Learning'}
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="card" style={{ marginTop: '40px' }}>
        <h3>Learning Statistics</h3>
        <div className="learning-stats">
          <div className="stat-item">
            <h4>Total Learning Hours</h4>
            <p className="stat-value">48 hrs</p>
          </div>
          <div className="stat-item">
            <h4>Courses Completed</h4>
            <p className="stat-value">3</p>
          </div>
          <div className="stat-item">
            <h4>Average Score</h4>
            <p className="stat-value">87%</p>
          </div>
          <div className="stat-item">
            <h4>Streak</h4>
            <p className="stat-value">14 days</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyCourses;