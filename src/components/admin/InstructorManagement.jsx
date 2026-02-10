import React, { useState } from 'react';
import '../student/Dashboard.css';

const InstructorManagement = () => {
  const [instructors, setInstructors] = useState([
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      email: 'sarah@instructor.edu',
      specialization: 'Web Development',
      experience: '10 years',
      status: 'verified',
      courses: 8,
      rating: 4.8,
      students: 245
    },
    {
      id: 2,
      name: 'Prof. Michael Chen',
      email: 'michael@instructor.edu',
      specialization: 'Data Science',
      experience: '8 years',
      status: 'verified',
      courses: 6,
      rating: 4.9,
      students: 189
    },
    {
      id: 3,
      name: 'Ms. Lisa Anderson',
      email: 'lisa@instructor.edu',
      specialization: 'UI/UX Design',
      experience: '5 years',
      status: 'pending',
      courses: 3,
      rating: 4.7,
      students: 102
    },
    {
      id: 4,
      name: 'Mr. David Wilson',
      email: 'david@instructor.edu',
      specialization: 'Digital Marketing',
      experience: '12 years',
      status: 'verified',
      courses: 10,
      rating: 4.6,
      students: 312
    },
    {
      id: 5,
      name: 'Dr. Emily Parker',
      email: 'emily@instructor.edu',
      specialization: 'Machine Learning',
      experience: '7 years',
      status: 'suspended',
      courses: 4,
      rating: 4.5,
      students: 98
    }
  ]);

  const handleVerification = (instructorId, status) => {
    setInstructors(instructors.map(instructor => 
      instructor.id === instructorId ? { ...instructor, status } : instructor
    ));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'verified': return '#10b981';
      case 'pending': return '#f59e0b';
      case 'suspended': return '#ef4444';
      default: return '#64748b';
    }
  };

  return (
    <div className="dashboard-content">
      <div className="card-header">
        <div>
          <h1>Instructor Management</h1>
          <p className="dashboard-subtitle">Manage and verify instructors</p>
        </div>
        <button className="btn btn-primary">+ Add Instructor</button>
      </div>

      <div className="instructors-table-container">
        <div className="table-responsive">
          <table className="instructors-table">
            <thead>
              <tr>
                <th>Instructor</th>
                <th>Specialization</th>
                <th>Experience</th>
                <th>Status</th>
                <th>Courses</th>
                <th>Rating</th>
                <th>Students</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {instructors.map(instructor => (
                <tr key={instructor.id}>
                  <td>
                    <div className="instructor-info-cell">
                      <div className="instructor-avatar">
                        {instructor.name.charAt(0)}
                      </div>
                      <div>
                        <div className="instructor-name">{instructor.name}</div>
                        <div className="instructor-email">{instructor.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="specialization-badge">
                      {instructor.specialization}
                    </span>
                  </td>
                  <td>
                    <span className="experience">{instructor.experience}</span>
                  </td>
                  <td>
                    <span 
                      className="status-badge"
                      style={{ 
                        backgroundColor: `${getStatusColor(instructor.status)}20`,
                        color: getStatusColor(instructor.status)
                      }}
                    >
                      {instructor.status.charAt(0).toUpperCase() + instructor.status.slice(1)}
                    </span>
                  </td>
                  <td>
                    <span className="courses-count">{instructor.courses}</span>
                  </td>
                  <td>
                    <div className="rating-display">
                      <span className="rating-value">{instructor.rating}</span>
                      <span className="rating-stars">★★★★★</span>
                    </div>
                  </td>
                  <td>
                    <span className="students-count">{instructor.students}</span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      {instructor.status === 'pending' && (
                        <>
                          <button 
                            className="btn-icon success"
                            onClick={() => handleVerification(instructor.id, 'verified')}
                            title="Verify"
                          >
                            ✓
                          </button>
                          <button 
                            className="btn-icon danger"
                            onClick={() => handleVerification(instructor.id, 'suspended')}
                            title="Reject"
                          >
                            ✗
                          </button>
                        </>
                      )}
                      <button className="btn-icon" title="View Profile">👁️</button>
                      <button className="btn-icon" title="Edit">✏️</button>
                      <button className="btn-icon" title="Message">💬</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card" style={{ marginTop: '40px' }}>
        <h3>Verification Requests</h3>
        <div className="verification-requests">
          {instructors
            .filter(instructor => instructor.status === 'pending')
            .map(instructor => (
              <div key={instructor.id} className="verification-card">
                <div className="verification-header">
                  <div className="instructor-info">
                    <div className="instructor-avatar">
                      {instructor.name.charAt(0)}
                    </div>
                    <div>
                      <h4>{instructor.name}</h4>
                      <p>{instructor.email}</p>
                    </div>
                  </div>
                  <div className="verification-actions">
                    <button 
                      className="btn btn-success"
                      onClick={() => handleVerification(instructor.id, 'verified')}
                    >
                      Approve
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleVerification(instructor.id, 'suspended')}
                    >
                      Reject
                    </button>
                    <button className="btn btn-outline">View Documents</button>
                  </div>
                </div>
                <div className="verification-details">
                  <div className="detail-item">
                    <span className="detail-label">Specialization:</span>
                    <span className="detail-value">{instructor.specialization}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Experience:</span>
                    <span className="detail-value">{instructor.experience}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Courses to Teach:</span>
                    <span className="detail-value">{instructor.courses}</span>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default InstructorManagement;