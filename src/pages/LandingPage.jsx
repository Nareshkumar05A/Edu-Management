import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import HeroSection from '../components/landing/HeroSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import PricingSection from '../components/landing/PricingSection';
import ReviewsSection from '../components/landing/ReviewsSection';
import SecuritySection from '../components/landing/SecuritySection';
import FAQSection from '../components/landing/FAQSection';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <ReviewsSection />
      <SecuritySection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default LandingPage;