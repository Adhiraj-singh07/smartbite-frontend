import React from "react";

const BrowseIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M11 4a7 7 0 1 0 4.387 12.455l4.079 4.078 1.414-1.414-4.078-4.079A7 7 0 0 0 11 4Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11 8.5V11l1.75 1.75"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CartIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M3 5h2l1.6 8.2a1 1 0 0 0 .98.8h8.92a1 1 0 0 0 .98-.8L19 8H7"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="9" cy="18" r="1.5" fill="currentColor" />
    <circle cx="17" cy="18" r="1.5" fill="currentColor" />
  </svg>
);

const DeliveryIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M3 7.5A1.5 1.5 0 0 1 4.5 6h8A1.5 1.5 0 0 1 14 7.5V15H4.5A1.5 1.5 0 0 1 3 13.5v-6Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 9h3.172a1.5 1.5 0 0 1 1.06.44l1.328 1.327A1.5 1.5 0 0 1 20 11.828V15h-6V9Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="7.5" cy="17.5" r="1.5" fill="currentColor" />
    <circle cx="16.5" cy="17.5" r="1.5" fill="currentColor" />
  </svg>
);

const steps = [
  {
    id: 1,
    icon: <BrowseIcon />,
    title: "Browse Restaurants",
    description: "Explore top-rated restaurants near you.",
    detail: "Filter by cravings, compare ratings, and discover your next favorite spot."
  },
  {
    id: 2,
    icon: <CartIcon />,
    title: "Add To Cart",
    description: "Choose your favorite dishes and add them to cart.",
    detail: "Build your order in seconds with clear pricing and a smooth checkout flow."
  },
  {
    id: 3,
    icon: <DeliveryIcon />,
    title: "Fast Delivery",
    description: "Get your food delivered quickly to your doorstep.",
    detail: "Track every step and enjoy hot, fresh meals delivered right to your door."
  }
];

function HowItWorksSection() {
  return (
    <section className="how-section">
      <div className="container">
        <div className="how-header">
          <span className="section-kicker">Simple 3-step flow</span>
          <h2 className="section-title">How SmartBite Works</h2>
          <p className="how-description">
            Ordering should feel effortless. Here is how SmartBite takes you
            from craving to checkout in just a few taps.
          </p>
        </div>

        <div className="how-grid">
          {steps.map((step) => (
            <div key={step.id} className="how-card">
              <div className="how-step-number">0{step.id}</div>
              <div className="how-icon">{step.icon}</div>
              <h4>{step.title}</h4>
              <p className="how-summary">{step.description}</p>
              <p className="how-detail">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
