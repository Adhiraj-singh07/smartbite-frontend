import React from "react";
import HeroSection from "../components/HeroSection";
import FeatureSection from "../components/FeatureSection";
import HowItWorksSection from "../components/HowItWorksSection";

function Home() {
  return (
    <div className="home-page">
      <HeroSection />

      <section className="features-section container">
        <div className="features-copy">
          <span className="section-kicker">Why people choose SmartBite</span>
          <h2 className="section-title">Everything built for a smoother ordering experience</h2>
          <p className="features-description">
            From reliable delivery to seamless checkout, every step is designed
            to help you get great food faster.
          </p>
        </div>

        <div className="features-grid">
        <FeatureSection
          icon="⚡"
          title="Fast Delivery"
          text="Get your food delivered in under 30 minutes."
          highlight="Quick arrival"
        />
        <FeatureSection
          icon="⭐"
          title="Top Restaurants"
          text="Choose from the best rated restaurants near you."
          highlight="Trusted partners"
        />
        <FeatureSection
          icon="🔒"
          title="Easy Payments"
          text="Multiple payment options with secure checkout."
          highlight="Safe checkout"
        />
        </div>
      </section>

      <HowItWorksSection />
    </div>
  );
}

export default Home;
