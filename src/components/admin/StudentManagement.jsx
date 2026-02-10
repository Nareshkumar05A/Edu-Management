import React, { useState } from 'react';
import '../student/Dashboard.css';

const StudentManagement = () => {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: 'John Doe',
      rollNo: '2023001',
      email: 'john@student.edu',
      course: 'Web Development Fundamentals',
      enrollmentDate: '2024-01-15',
      status: 'active',
      attendance: 92,
      grade: 'A'
    },
    {
      id: 2,
      name: 'Jane Smith',
      rollNo: '2023002',
      email: 'jane@student.edu',
      course: 'Advanced JavaScript',
      enrollmentDate: '2024-01-10',
      status: 'active',
      attendance: 85,
      grade: 'B+'
    },
    {
      id: 3,
      name: 'Bob Johnson',
      rollNo: '2023003',
      email: 'bob@student.edu',
      course: 'React Masterclass',
      enrollmentDate: '2024-01-20',
      status: 'inactive',
      attendance: 45,
      grade: 'C'
    },
    {
      id: 4,
      name: 'Alice Brown',
      rollNo: '2023004',
      email: 'alice@student.edu',
      course: 'Data Science',
      enrollmentDate: '2024-01-25',
      status: 'active',
      attendance: 98,
      grade: 'A+'
    },
    {
      id: 5,
      name: 'Charlie Wilson',
      rollNo: '2023005',
      email: 'charlie@student.edu',
      course: 'Digital Marketing',
      enrollmentDate: '2024-01-30',
      status: 'active',
      attendance: 76,
      grade: 'B'
    }
  ]);

  return (
    <div className="dashboard-content">
      <div className="card-header">
        <div>
          <h1>Student Management</h1>
          <p className="dashboard-subtitle">Manage student profiles and enrollment</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary">+ Add Student</button>
          <button className="btn btn-outline">Import CSV</button>
        </div>
      </div>

      <div className="students-grid">
        {students.map(student => (
          <div key={student.id} className="student-card">
            <div className="student-header">
              <div className="student-avatar">
                {student.name.charAt(0)}
              </div>
              <div className="student-info">
                <h3 className="student-name">{student.name}</h3>
                <p className="student-email">{student.email}</p>
              </div>
              <span className={`status-badge ${student.status}`}>
                {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
              </span>
            </div>
            
            <div className="student-details">
              <div className="detail-row">
                <span className="detail-label">Roll No:</span>
                <span className="detail-value">{student.rollNo}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Course:</span>
                <span className="detail-value">{student.course}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Enrolled:</span>
                <span className="detail-value">
                  {new Date(student.enrollmentDate).toLocaleDateString()}
                </span>
              </div>
            </div>
            
            <div className="student-performance">
              <div className="performance-item">
                <span className="performance-label">Attendance</span>
                <div className="performance-bar">
                  <div 
                    className="performance-fill" 
                    style={{ width: `${student.attendance}%` }}
                  ></div>
                </div>
                <span className="performance-value">{student.attendance}%</span>
              </div>
              <div className="performance-item">
                <span className="performance-label">Grade</span>
                <span className="grade-value">{student.grade}</span>
              </div>
            </div>
            
            <div className="student-actions">
              <button className="btn btn-outline btn-sm">View Profile</button>
              <button className="btn btn-primary btn-sm">Edit</button>
              <button className="btn-icon">📧</button>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '40px' }}>
        <h3>Student Analytics</h3>
        <div className="analytics-content">
          <div className="chart-placeholder">
            <div className="chart-title">Enrollment Trend</div>
            <div className="chart-bars">
              <div className="chart-bar" style={{ height: '60%' }}></div>
              <div className="chart-bar" style={{ height: '75%' }}></div>
              <div className="chart-bar" style={{ height: '85%' }}></div>
              <div className="chart-bar" style={{ height: '90%' }}></div>
              <div className="chart-bar" style={{ height: '95%' }}></div>
            </div>
          </div>
          <div className="analytics-stats">
            <div className="stat-item">
              <h4>Total Students</h4>
              <p className="stat-value-large">{students.length}</p>
            </div>
            <div className="stat-item">
              <h4>Active Students</h4>
              <p className="stat-value-large">
                {students.filter(s => s.status === 'active').length}
              </p>
            </div>
            <div className="stat-item">
              <h4>Avg Attendance</h4>
              <p className="stat-value-large">
                {Math.round(students.reduce((sum, s) => sum + s.attendance, 0) / students.length)}%
              </p>
            </div>
            <div className="stat-item">
              <h4>Avg Grade</h4>
              <p className="stat-value-large">B+</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentManagement;