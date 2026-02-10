import React, { useState } from 'react';
import '../student/Dashboard.css';

const AttendanceTracker = () => {
  const [selectedCourse, setSelectedCourse] = useState('WD101');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  
  const courses = [
    { id: 'WD101', name: 'Web Development Fundamentals', students: 45 },
    { id: 'JS201', name: 'Advanced JavaScript', students: 32 },
    { id: 'RM301', name: 'React Masterclass', students: 28 }
  ];

  const students = [
    { id: 1, name: 'John Doe', rollNo: '2023001', email: 'john@student.edu' },
    { id: 2, name: 'Jane Smith', rollNo: '2023002', email: 'jane@student.edu' },
    { id: 3, name: 'Bob Johnson', rollNo: '2023003', email: 'bob@student.edu' },
    { id: 4, name: 'Alice Brown', rollNo: '2023004', email: 'alice@student.edu' },
    { id: 5, name: 'Charlie Wilson', rollNo: '2023005', email: 'charlie@student.edu' },
    { id: 6, name: 'Diana Miller', rollNo: '2023006', email: 'diana@student.edu' }
  ];

  const [attendance, setAttendance] = useState(
    students.map(student => ({
      ...student,
      status: 'present',
      time: '10:00 AM'
    }))
  );

  const handleStatusChange = (studentId, status) => {
    setAttendance(prev => 
      prev.map(student => 
        student.id === studentId 
          ? { ...student, status, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
          : student
      )
    );
  };

  const handleBulkAction = (status) => {
    setAttendance(prev => 
      prev.map(student => ({
        ...student,
        status,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }))
    );
  };

  const calculateStats = () => {
    const total = attendance.length;
    const present = attendance.filter(s => s.status === 'present').length;
    const absent = attendance.filter(s => s.status === 'absent').length;
    const late = attendance.filter(s => s.status === 'late').length;
    
    return {
      total,
      present,
      absent,
      late,
      presentPercentage: ((present / total) * 100).toFixed(1)
    };
  };

  const stats = calculateStats();

  return (
    <div className="dashboard-content">
      <div className="card-header">
        <div>
          <h1>Attendance Tracker</h1>
          <p className="dashboard-subtitle">Track and manage student attendance</p>
        </div>
        <div className="attendance-controls">
          <select 
            className="form-control" 
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
          >
            {courses.map(course => (
              <option key={course.id} value={course.id}>
                {course.name} ({course.students} students)
              </option>
            ))}
          </select>
          <input
            type="date"
            className="form-control"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
          <button className="btn btn-primary" onClick={() => alert('Attendance saved!')}>
            Save Attendance
          </button>
        </div>
      </div>

      <div className="attendance-stats-cards">
        <div className="stat-card">
          <h3>{stats.total}</h3>
          <p>Total Students</p>
        </div>
        <div className="stat-card" style={{ borderLeftColor: '#10b981' }}>
          <h3 style={{ color: '#10b981' }}>{stats.present}</h3>
          <p>Present</p>
          <span className="stat-percentage">{stats.presentPercentage}%</span>
        </div>
        <div className="stat-card" style={{ borderLeftColor: '#ef4444' }}>
          <h3 style={{ color: '#ef4444' }}>{stats.absent}</h3>
          <p>Absent</p>
        </div>
        <div className="stat-card" style={{ borderLeftColor: '#f59e0b' }}>
          <h3 style={{ color: '#f59e0b' }}>{stats.late}</h3>
          <p>Late</p>
        </div>
      </div>

      <div className="bulk-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons-group">
          <button 
            className="btn btn-success" 
            onClick={() => handleBulkAction('present')}
          >
            Mark All Present
          </button>
          <button 
            className="btn btn-danger" 
            onClick={() => handleBulkAction('absent')}
          >
            Mark All Absent
          </button>
          <button 
            className="btn btn-warning" 
            onClick={() => handleBulkAction('late')}
          >
            Mark All Late
          </button>
          <button 
            className="btn btn-outline"
            onClick={() => handleBulkAction('')}
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="attendance-table-container">
        <div className="table-header">
          <h3>Student Attendance - {selectedDate}</h3>
          <div className="status-filters">
            <button className="status-filter active">All ({stats.total})</button>
            <button className="status-filter present">Present ({stats.present})</button>
            <button className="status-filter absent">Absent ({stats.absent})</button>
            <button className="status-filter late">Late ({stats.late})</button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map(student => (
                <tr key={student.id}>
                  <td>
                    <span className="roll-no">{student.rollNo}</span>
                  </td>
                  <td>
                    <div className="student-info">
                      <div className="student-avatar">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <div className="student-name">{student.name}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="student-email">{student.email}</span>
                  </td>
                  <td>
                    <select
                      className={`status-select ${student.status}`}
                      value={student.status}
                      onChange={(e) => handleStatusChange(student.id, e.target.value)}
                    >
                      <option value="present">Present</option>
                      <option value="absent">Absent</option>
                      <option value="late">Late</option>
                      <option value="excused">Excused</option>
                    </select>
                  </td>
                  <td>
                    <span className="attendance-time">{student.time}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-icon success" 
                        onClick={() => handleStatusChange(student.id, 'present')}
                        title="Mark Present"
                      >
                        ✓
                      </button>
                      <button 
                        className="btn-icon danger" 
                        onClick={() => handleStatusChange(student.id, 'absent')}
                        title="Mark Absent"
                      >
                        ✗
                      </button>
                      <button 
                        className="btn-icon warning" 
                        onClick={() => handleStatusChange(student.id, 'late')}
                        title="Mark Late"
                      >
                        ⏰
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
        <h3>Generate QR Code for Today's Attendance</h3>
        <div className="qr-section">
          <div className="qr-code-placeholder">
            <div className="qr-code">
              <div className="qr-pattern"></div>
              <div className="qr-text">Scan to mark attendance</div>
            </div>
          </div>
          <div className="qr-details">
            <h4>QR Code Attendance</h4>
            <p>Students can scan this QR code to mark their attendance automatically.</p>
            <div className="qr-stats">
              <div className="qr-stat">
                <span className="stat-label">Valid Until</span>
                <span className="stat-value">Today, 11:59 PM</span>
              </div>
              <div className="qr-stat">
                <span className="stat-label">Scanned</span>
                <span className="stat-value">12/45 students</span>
              </div>
            </div>
            <button className="btn btn-primary">Generate New QR Code</button>
            <button className="btn btn-outline">Download QR</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceTracker;