import React, { useState } from 'react';
import './FAQSection.css';

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'How does the course management system work?',
      answer: 'Our system provides a complete platform for creating, organizing, and delivering courses. Instructors can upload materials, create assignments, track progress, and communicate with students—all in one place. Students get a unified dashboard for all their courses.'
    },
    {
      question: 'Is there a free trial available?',
      answer: 'Yes, we offer a 14-day free trial for all paid plans. No credit card required. You get full access to all features during the trial period.'
    },
    {
      question: 'How secure is my data?',
      answer: 'We use enterprise-grade security measures including AES-256 encryption, SOC 2 Type II certification, GDPR and FERPA compliance, regular security audits, and mandatory two-factor authentication for administrators.'
    },
    {
      question: 'Can I integrate with my existing systems?',
      answer: 'Yes! EduManage offers API access and pre-built integrations with popular Learning Management Systems (LMS), Student Information Systems (SIS), and authentication providers like Google, Microsoft, and SAML.'
    },
    {
      question: 'What kind of support do you provide?',
      answer: 'We provide 24/7 email support, priority phone support for enterprise plans, comprehensive documentation, video tutorials, and regular training webinars. Enterprise customers get a dedicated account manager.'
    },
    {
      question: 'How much does it cost?',
      answer: 'We offer flexible pricing plans starting from free for individual teachers, $29/month for growing institutions, and custom enterprise pricing for large organizations. All paid plans include a 14-day free trial.'
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-description">
            Everything you need to know about our Course Management System.
          </p>
        </div>

        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            >
              <div 
                className="faq-question" 
                onClick={() => toggleFAQ(index)}
              >
                <h3>{faq.question}</h3>
                <span className="faq-icon">{activeIndex === index ? '−' : '+'}</span>
              </div>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="contact-cta">
          <p>Still have questions? We're here to help!</p>
          <div className="contact-buttons">
            <button className="btn btn-primary">Contact Support</button>
            <button className="btn btn-outline">Schedule a Demo</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;