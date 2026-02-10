import React from 'react';
import './PricingSection.css';

const PricingSection = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for individual teachers',
      features: [
        'Up to 50 students',
        '5 courses',
        'Basic assignment system',
        'Email support',
        '1GB storage'
      ],
      cta: 'Get Started Free',
      popular: false
    },
    {
      name: 'Pro',
      price: '$29',
      period: 'per month',
      description: 'Best for growing institutions',
      features: [
        'Up to 500 students',
        'Unlimited courses',
        'Advanced analytics',
        'Priority support',
        '10GB storage',
        'Custom branding',
        'API access'
      ],
      cta: 'Start 14-Day Trial',
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'tailored pricing',
      description: 'For large educational organizations',
      features: [
        'Unlimited students',
        'Unlimited courses',
        'Dedicated support',
        'White-label solution',
        'Custom integrations',
        'On-premise deployment',
        'SLA guarantee'
      ],
      cta: 'Contact Sales',
      popular: false
    }
  ];

  return (
    <section id="pricing" className="pricing-section section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <p className="section-description">
            Choose the perfect plan for your educational needs. No hidden fees, no surprises.
          </p>
        </div>

        <div className="pricing-cards">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`pricing-card ${plan.popular ? 'popular' : ''}`}
            >
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              
              <div className="pricing-header">
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="price">{plan.price}</span>
                  <span className="period">/{plan.period}</span>
                </div>
                <p className="plan-description">{plan.description}</p>
              </div>

              <div className="plan-features">
                <ul>
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="feature-icon">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <button className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'} btn-block`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="pricing-faq">
          <h3>Frequently Asked Questions</h3>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>Can I switch plans later?</h4>
              <p>Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
            </div>
            <div className="faq-item">
              <h4>Is there a free trial?</h4>
              <p>Yes, all paid plans come with a 14-day free trial. No credit card required for the trial.</p>
            </div>
            <div className="faq-item">
              <h4>What payment methods do you accept?</h4>
              <p>We accept all major credit cards, PayPal, and bank transfers for annual plans.</p>
            </div>
            <div className="faq-item">
              <h4>Do you offer educational discounts?</h4>
              <p>Yes, we offer special discounts for non-profit educational institutions. Contact our sales team.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;