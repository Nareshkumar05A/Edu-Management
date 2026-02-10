import React from 'react';
import './Dashboard.css';

const Grades = () => {
  const grades = [
    {
      course: 'Web Development Fundamentals',
      assignments: [
        { name: 'HTML/CSS Project', grade: 92, max: 100, weight: 20 },
        { name: 'JavaScript Quiz', grade: 88, max: 100, weight: 15 },
        { name: 'Final Project', grade: 95, max: 100, weight: 30 }
      ],
      currentGrade: 'A',
      percentage: 91.8
    },
    {
      course: 'Data Structures & Algorithms',
      assignments: [
        { name: 'Array Operations', grade: 85, max: 100, weight: 15 },
        { name: 'Sorting Algorithms', grade: 78, max: 100, weight: 20 },
        { name: 'Final Exam', grade: 82, max: 100, weight: 40 }
      ],
      currentGrade: 'B+',
      percentage: 81.2
    },
    {
      course: 'Machine Learning Basics',
      assignments: [
        { name: 'Linear Regression', grade: 94, max: 100, weight: 25 },
        { name: 'Neural Networks', grade: 87, max: 100, weight: 30 }
      ],
      currentGrade: 'A-',
      percentage: 89.5
    }
  ];

  const getGradeColor = (grade) => {
    if (grade >= 90) return '#10b981';
    if (grade >= 80) return '#3b82f6';
    if (grade >= 70) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="dashboard-content">
      <div className="card-header">
        <h1>Grades & Performance</h1>
        <div className="grades-summary">
          <div className="overall-grade">
            <span className="grade-label">Overall GPA</span>
            <span className="grade-value">3.6</span>
          </div>
        </div>
      </div>

      <div className="grades-overview">
        {grades.map((course, index) => (
          <div key={index} className="course-grade-card">
            <div className="course-grade-header">
              <div>
                <h3 className="course-grade-title">{course.course}</h3>
                <div className="course-grade-meta">
                  <span className="grade-badge" style={{ backgroundColor: `${getGradeColor(course.percentage)}20`, color: getGradeColor(course.percentage) }}>
                    {course.currentGrade}
                  </span>
                  <span className="grade-percentage">{course.percentage}%</span>
                </div>
              </div>
              <div className="course-grade-overall">
                <div 
                  className="grade-circle"
                  style={{ 
                    background: `conic-gradient(${getGradeColor(course.percentage)} ${course.percentage * 3.6}deg, #e2e8f0 0deg)` 
                  }}
                >
                  <span className="circle-value">{course.percentage}%</span>
                </div>
              </div>
            </div>

            <div className="assignments-breakdown">
              <h4>Assignments Breakdown</h4>
              <div className="assignments-list">
                {course.assignments.map((assignment, idx) => (
                  <div key={idx} className="assignment-grade-item">
                    <div className="assignment-info">
                      <span className="assignment-name">{assignment.name}</span>
                      <span className="assignment-weight">Weight: {assignment.weight}%</span>
                    </div>
                    <div className="assignment-grade">
                      <span className="grade-score">{assignment.grade}/{assignment.max}</span>
                      <div className="grade-bar">
                        <div 
                          className="grade-bar-fill" 
                          style={{ 
                            width: `${(assignment.grade / assignment.max) * 100}%`,
                            backgroundColor: getGradeColor(assignment.grade)
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: '40px' }}>
        <h3>Performance Analytics</h3>
        <div className="analytics-grid">
          <div className="analytics-card">
            <h4>Grade Distribution</h4>
            <div className="grade-distribution">
              <div className="distribution-item">
                <span className="distribution-label">A (90-100)</span>
                <div className="distribution-bar">
                  <div className="distribution-fill" style={{ width: '45%' }}></div>
                </div>
                <span className="distribution-value">45%</span>
              </div>
              <div className="distribution-item">
                <span className="distribution-label">B (80-89)</span>
                <div className="distribution-bar">
                  <div className="distribution-fill" style={{ width: '35%', backgroundColor: '#3b82f6' }}></div>
                </div>
                <span className="distribution-value">35%</span>
              </div>
              <div className="distribution-item">
                <span className="distribution-label">C (70-79)</span>
                <div className="distribution-bar">
                  <div className="distribution-fill" style={{ width: '15%', backgroundColor: '#f59e0b' }}></div>
                </div>
                <span className="distribution-value">15%</span>
              </div>
              <div className="distribution-item">
                <span className="distribution-label">D/F (0-69)</span>
                <div className="distribution-bar">
                  <div className="distribution-fill" style={{ width: '5%', backgroundColor: '#ef4444' }}></div>
                </div>
                <span className="distribution-value">5%</span>
              </div>
            </div>
          </div>

          <div className="analytics-card">
            <h4>Trend Analysis</h4>
            <div className="trend-chart">
              <div className="trend-item">
                <span className="trend-month">Sep</span>
                <div className="trend-bar" style={{ height: '60%' }}></div>
                <span className="trend-value">78%</span>
              </div>
              <div className="trend-item">
                <span className="trend-month">Oct</span>
                <div className="trend-bar" style={{ height: '75%' }}></div>
                <span className="trend-value">82%</span>
              </div>
              <div className="trend-item">
                <span className="trend-month">Nov</span>
                <div className="trend-bar" style={{ height: '85%' }}></div>
                <span className="trend-value">88%</span>
              </div>
              <div className="trend-item">
                <span className="trend-month">Dec</span>
                <div className="trend-bar" style={{ height: '92%' }}></div>
                <span className="trend-value">91%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Grades;