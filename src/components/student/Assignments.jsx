import React, { useState } from 'react';
import './Dashboard.css';

const Assignments = () => {
  const [assignments, setAssignments] = useState([
    {
      id: 1,
      title: 'Web Development Project',
      course: 'Web Development Fundamentals',
      dueDate: '2024-01-15',
      status: 'pending',
      submitted: false,
      grade: null,
      maxPoints: 100
    },
    {
      id: 2,
      title: 'Algorithm Implementation',
      course: 'Data Structures & Algorithms',
      dueDate: '2024-01-10',
      status: 'submitted',
      submitted: true,
      grade: 85,
      maxPoints: 100
    },
    {
      id: 3,
      title: 'Marketing Campaign Analysis',
      course: 'Digital Marketing Strategy',
      dueDate: '2024-01-20',
      status: 'pending',
      submitted: false,
      grade: null,
      maxPoints: 100
    },
    {
      id: 4,
      title: 'ML Model Training',
      course: 'Machine Learning Basics',
      dueDate: '2024-01-05',
      status: 'graded',
      submitted: true,
      grade: 92,
      maxPoints: 100
    },
    {
      id: 5,
      title: 'Business Case Study',
      course: 'Business Analytics',
      dueDate: '2024-01-25',
      status: 'pending',
      submitted: false,
      grade: null,
      maxPoints: 100
    }
  ]);

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return '#f59e0b';
      case 'submitted': return '#3b82f6';
      case 'graded': return '#10b981';
      default: return '#64748b';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'pending': return 'Pending';
      case 'submitted': return 'Submitted';
      case 'graded': return 'Graded';
      default: return 'Unknown';
    }
  };

  const handleSubmit = (id) => {
    setAssignments(assignments.map(assignment => 
      assignment.id === id ? { ...assignment, status: 'submitted', submitted: true } : assignment
    ));
  };

  return (
    <div className="dashboard-content">
      <div className="card-header">
        <h1>Assignments</h1>
        <div className="assignment-filters">
          <select className="form-control" style={{ width: '200px' }}>
            <option value="all">All Assignments</option>
            <option value="pending">Pending</option>
            <option value="submitted">Submitted</option>
            <option value="graded">Graded</option>
          </select>
        </div>
      </div>

      <div className="assignments-list">
        {assignments.map(assignment => (
          <div key={assignment.id} className="assignment-card">
            <div className="assignment-header">
              <div>
                <h3 className="assignment-title">{assignment.title}</h3>
                <p className="assignment-course">{assignment.course}</p>
              </div>
              <div className="assignment-meta">
                <span 
                  className="assignment-status"
                  style={{ backgroundColor: `${getStatusColor(assignment.status)}20`, color: getStatusColor(assignment.status) }}
                >
                  {getStatusText(assignment.status)}
                </span>
                <span className="assignment-due">
                  📅 Due: {new Date(assignment.dueDate).toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="assignment-body">
              <div className="assignment-details">
                <div className="detail-item">
                  <span className="detail-label">Submission Status:</span>
                  <span className={`detail-value ${assignment.submitted ? 'submitted' : 'not-submitted'}`}>
                    {assignment.submitted ? '✓ Submitted' : '✗ Not Submitted'}
                  </span>
                </div>
                {assignment.grade !== null && (
                  <div className="detail-item">
                    <span className="detail-label">Grade:</span>
                    <span className="detail-value grade">
                      {assignment.grade}/{assignment.maxPoints}
                      <span className="grade-percentage">
                        ({Math.round((assignment.grade / assignment.maxPoints) * 100)}%)
                      </span>
                    </span>
                  </div>
                )}
              </div>

              <div className="assignment-actions">
                {!assignment.submitted ? (
                  <>
                    <button className="btn btn-primary" onClick={() => handleSubmit(assignment.id)}>
                      Submit Assignment
                    </button>
                    <button className="btn btn-outline">View Requirements</button>
                  </>
                ) : assignment.status === 'graded' ? (
                  <>
                    <button className="btn btn-primary">View Feedback</button>
                    <button className="btn btn-outline">Download Submission</button>
                  </>
                ) : (
                  <button className="btn btn-outline">View Submission</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '40px' }}>
        <h3>Assignment Statistics</h3>
        <div className="assignment-stats">
          <div className="stat-card">
            <h4>Total Assignments</h4>
            <p className="stat-value-large">{assignments.length}</p>
          </div>
          <div className="stat-card">
            <h4>Pending</h4>
            <p className="stat-value-large">
              {assignments.filter(a => a.status === 'pending').length}
            </p>
          </div>
          <div className="stat-card">
            <h4>Average Grade</h4>
            <p className="stat-value-large">
              {(() => {
                const graded = assignments.filter(a => a.grade !== null);
                if (graded.length === 0) return 'N/A';
                const avg = graded.reduce((sum, a) => sum + a.grade, 0) / graded.length;
                return `${Math.round(avg)}%`;
              })()}
            </p>
          </div>
          <div className="stat-card">
            <h4>Submission Rate</h4>
            <p className="stat-value-large">
              {Math.round((assignments.filter(a => a.submitted).length / assignments.length) * 100)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assignments;