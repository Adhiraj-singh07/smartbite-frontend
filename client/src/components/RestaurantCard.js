import React from "react";
import { Link } from "react-router-dom";

function RestaurantCard({ restaurant }) {
  const cuisines = restaurant.description
    .split(",")
    .map((cuisine) => cuisine.trim())
    .filter(Boolean);
  const etaMinutes = 20 + (restaurant.id % 5) * 5;
  const costForTwo = restaurant.menu.length
    ? Math.round(
        (restaurant.menu.reduce((sum, item) => sum + item.price, 0) /
          restaurant.menu.length) *
          2
      )
    : 300;

  return (
    <div className="col-xl-3 col-lg-4 col-md-6 mb-4">
      <div className="card restaurant-card h-100">
        <div className="restaurant-image-wrap">
          <img
            src={restaurant.image}
            className="restaurant-image"
            alt={restaurant.name}
          />
          <div className="restaurant-image-overlay" />
          <div className="restaurant-badges">
            <span className="rating-badge">★ {restaurant.rating}</span>
            <span className="delivery-badge">{etaMinutes} min</span>
          </div>
        </div>

        <div className="card-body restaurant-card-body">
          <div className="restaurant-card-header">
            <h5 className="card-title">{restaurant.name}</h5>
            <span className="cost-for-two">₹{costForTwo} for two</span>
          </div>

          <p className="card-text">{restaurant.description}</p>

          <div className="cuisine-list">
            {cuisines.slice(0, 2).map((cuisine) => (
              <span key={cuisine} className="cuisine-pill">
                {cuisine}
              </span>
            ))}
          </div>

          <Link
            to={`/restaurant/${restaurant.id}`}
            className="restaurant-card-btn"
          >
            View Menu
          </Link>
        </div>
      </div>
    </div>
  );
}

export default RestaurantCard;
