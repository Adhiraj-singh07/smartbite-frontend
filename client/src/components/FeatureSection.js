import React from "react";

function FeatureSection({ icon, title, text, highlight }) {
  return (
    <div className="feature-box">
      <div className="feature-icon">{icon}</div>
      <div className="feature-content">
        <span className="feature-highlight">{highlight}</span>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default FeatureSection;
