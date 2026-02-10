import React from 'react';
import './ReviewsSection.css';

const ReviewsSection = () => {
  const reviews = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      role: 'University Professor',
      institution: 'Stanford University',
      rating: 5,
      comment: 'EduManage has revolutionized how we handle course administration. The analytics are incredibly detailed.',
      avatar: 'SJ'
    },
    {
      id: 2,
      name: 'Mark Thompson',
      role: 'IT Director',
      institution: 'MIT',
      rating: 5,
      comment: 'Implementation was seamless. Our faculty loves the intuitive interface and powerful features.',
      avatar: 'MT'
    },
    {
      id: 3,
      name: 'Lisa Anderson',
      role: 'Department Head',
      institution: 'Harvard University',
      rating: 4,
      comment: 'The student engagement tools have improved our course completion rates by 30%. Highly recommended!',
      avatar: 'LA'
    }
  ];

  const stats = [
    { value: '98%', label: 'Customer Satisfaction' },
    { value: '4.8/5', label: 'Average Rating' },
    { value: '500+', label: 'Institutions' },
    { value: '24/7', label: 'Support Available' }
  ];

  return (
    <section id="reviews" className="reviews-section section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Trusted by Leading Institutions</h2>
          <p className="section-description">
            See what educators and administrators are saying about EduManage.
          </p>
        </div>

        <div className="reviews-grid">
          {reviews.map(review => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <div className="reviewer-avatar">{review.avatar}</div>
                <div className="reviewer-info">
                  <h4 className="reviewer-name">{review.name}</h4>
                  <p className="reviewer-role">{review.role}</p>
                  <p className="reviewer-institution">{review.institution}</p>
                </div>
              </div>
              
              <div className="review-rating">
                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
              </div>
              
              <p className="review-comment">"{review.comment}"</p>
              
              <div className="review-date">Verified User • 2 weeks ago</div>
            </div>
          ))}
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <h3 className="stat-value">{stat.value}</h3>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="trusted-by">
          <h3>Trusted By</h3>
          <div className="institutions-grid">
            <div className="institution">Stanford</div>
            <div className="institution">MIT</div>
            <div className="institution">Harvard</div>
            <div className="institution">Oxford</div>
            <div className="institution">Cambridge</div>
            <div className="institution">Berkeley</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;