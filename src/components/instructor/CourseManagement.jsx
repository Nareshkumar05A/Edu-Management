import React, { useState } from 'react';
import '../student/Dashboard.css';

const CourseManagement = () => {
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: 'Web Development Fundamentals',
      code: 'WD101',
      students: 45,
      status: 'active',
      created: '2024-01-15',
      rating: 4.8,
      revenue: '$2,450'
    },
    {
      id: 2,
      title: 'Advanced JavaScript',
      code: 'JS201',
      students: 32,
      status: 'active',
      created: '2024-02-10',
      rating: 4.9,
      revenue: '$1,890'
    },
    {
      id: 3,
      title: 'React Masterclass',
      code: 'RM301',
      students: 28,
      status: 'draft',
      created: '2024-03-05',
      rating: null,
      revenue: '$0'
    },
    {
      id: 4,
      title: 'Node.js Backend Development',
      code: 'NB401',
      students: 56,
      status: 'active',
      created: '2024-01-20',
      rating: 4.7,
      revenue: '$3,120'
    },
    {
      id: 5,
      title: 'Full Stack Web Development',
      code: 'FS501',
      students: 38,
      status: 'archived',
      created: '2023-12-15',
      rating: 4.6,
      revenue: '$2,890'
    }
  ]);

  const [stats, setStats] = useState({
    totalCourses: 5,
    totalStudents: 199,
    totalRevenue: '$10,350',
    avgRating: 4.75
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return '#10b981';
      case 'draft': return '#f59e0b';
      case 'archived': return '#64748b';
      default: return '#ef4444';
    }
  };

  const handleAction = (courseId, action) => {
    switch(action) {
      case 'edit':
        alert(`Edit course ${courseId}`);
        break;
      case 'archive':
        setCourses(courses.map(course => 
          course.id === courseId ? { ...course, status: 'archived' } : course
        ));
        break;
      case 'delete':
        if (window.confirm('Are you sure you want to delete this course?')) {
          setCourses(courses.filter(course => course.id !== courseId));
          setStats(prev => ({
            ...prev,
            totalCourses: prev.totalCourses - 1
          }));
        }
        break;
      default:
        break;
    }
  };

  return (
    <div className="dashboard-content">
      <div className="card-header">
        <div>
          <h1>Course Management</h1>
          <p className="dashboard-subtitle">Manage all your courses and track performance</p>
        </div>
        <button className="btn btn-primary">+ Create New Course</button>
      </div>

      <div className="instructor-stats">
        <div className="stat-card">
          <h3>{stats.totalCourses}</h3>
          <p>Total Courses</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalStudents}</h3>
          <p>Total Students</p>
        </div>
        <div className="stat-card">
          <h3>{stats.totalRevenue}</h3>
          <p>Total Revenue</p>
        </div>
        <div className="stat-card">
          <h3>{stats.avgRating}</h3>
          <p>Average Rating</p>
          <span className="rating-stars">★★★★★</span>
        </div>
      </div>

      <div className="courses-table-container">
        <div className="table-header">
          <h3>All Courses</h3>
          <div className="table-filters">
            <select className="form-control">
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search courses..."
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="courses-table">
            <thead>
              <tr>
                <th>Course Title</th>
                <th>Course Code</th>
                <th>Students</th>
                <th>Status</th>
                <th>Rating</th>
                <th>Revenue</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map(course => (
                <tr key={course.id}>
                  <td>
                    <div className="course-info">
                      <div className="course-avatar">📚</div>
                      <div>
                        <div className="course-title">{course.title}</div>
                        <div className="course-date">
                          Created: {new Date(course.created).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="course-code">{course.code}</span>
                  </td>
                  <td>
                    <span className="student-count">{course.students}</span>
                  </td>
                  <td>
                    <span 
                      className="status-badge"
                      style={{ 
                        backgroundColor: `${getStatusColor(course.status)}20`,
                        color: getStatusColor(course.status)
                      }}
                    >
                      {course.status.charAt(0).toUpperCase() + course.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    {course.rating ? (
                      <div className="course-rating">
                        <span className="rating-value">{course.rating}</span>
                        <span className="rating-stars">★★★★★</span>
                      </div>
                    ) : (
                      <span className="no-rating">No ratings yet</span>
                    )}
                  </td>
                  <td>
                    <span className="course-revenue">{course.revenue}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-icon" 
                        onClick={() => handleAction(course.id, 'edit')}
                        title="Edit"
                      >
                        ✏️
                      </button>
                      <button 
                        className="btn-icon" 
                        onClick={() => handleAction(course.id, 'archive')}
                        title="Archive"
                      >
                        📁
                      </button>
                      <button 
                        className="btn-icon delete" 
                        onClick={() => handleAction(course.id, 'delete')}
                        title="Delete"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card" style={{ marginTop: '40px' }}>
        <h3>Quick Actions</h3>
        <div className="quick-actions-grid">
          <button className="action-button">
            <span className="action-icon">📊</span>
            <span className="action-text">View Analytics</span>
          </button>
          <button className="action-button">
            <span className="action-icon">👥</span>
            <span className="action-text">Manage Students</span>
          </button>
          <button className="action-button">
            <span className="action-icon">📝</span>
            <span className="action-text">Create Assignment</span>
          </button>
          <button className="action-button">
            <span className="action-icon">💬</span>
            <span className="action-text">Send Announcement</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseManagement;