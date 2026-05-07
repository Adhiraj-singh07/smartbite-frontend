import React from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { restaurants } from "../data/RestaurantsData";

const menuItemImageMap = {
  "Veg Sub": "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80",
  "Chicken Sub": "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=900&q=80",
  "Paneer Tikka Sub": "https://images.unsplash.com/photo-1481070414801-51fd732d7184?auto=format&fit=crop&w=900&q=80",
  "Cold Coffee": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80",
  "Margherita Pizza": "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80",
  "Farmhouse Pizza": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
  "Garlic Bread": "https://images.unsplash.com/photo-1619531038896-7c4f0bb2f0a3?auto=format&fit=crop&w=900&q=80",
  "Cheese Burst": "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=900&q=80"
};

const getMenuItemImage = (itemName) =>
  menuItemImageMap[itemName] ||
  `https://source.unsplash.com/900x600/?${encodeURIComponent(itemName)},food`;

function RestaurantMenu({ addToCart, cartItems, increaseQuantity, decreaseQuantity }) {
  const { id } = useParams();

  const restaurant = restaurants.find(
    (r) => r.id === parseInt(id)
  );

  if (!restaurant) {
    return (
      <div className="container page-section">
        <h3>Restaurant Not Found</h3>
      </div>
    );
  }

  return (
    <div className="container page-section">
      <Link to="/restaurants" className="restaurant-back-btn">
        ← Back to Restaurants
      </Link>

      <div className="page-heading menu-page-heading">
        <h2>{restaurant.name}</h2>
        <p>{restaurant.description}</p>
      </div>
      <div className="menu-divider" />

      <h4>Menu</h4>

      <div className="row g-4">
        {restaurant.menu.map((item) => {
          const cartItemId = `${restaurant.id}-${item.id}`;
          const cartItem = cartItems.find((cartEntry) => cartEntry.id === cartItemId);
          const quantity = cartItem ? cartItem.quantity : 0;

          return (
            <div key={item.id} className="col-lg-4 col-md-6">
              <div className="card menu-card">
                <img
                  src={getMenuItemImage(item.item)}
                  className="menu-item-image"
                  alt={item.item}
                  onError={(e) => {
                    e.currentTarget.src = restaurant.image;
                  }}
                />

                <div className="menu-card-body">
                  <h5>{item.item}</h5>
                  <div className="menu-card-footer">
                    <p className="menu-price">₹ {item.price}</p>
                    {quantity === 0 ? (
                      <button
                        className="menu-add-btn"
                        onClick={() =>
                          addToCart({
                            ...item,
                            id: cartItemId,
                            restaurantId: restaurant.id
                          })
                        }
                      >
                        Add to Cart
                      </button>
                    ) : (
                      <div className="menu-qty-controls">
                        <button
                          className="menu-qty-btn"
                          onClick={() => decreaseQuantity(cartItemId)}
                        >
                          -
                        </button>
                        <span className="menu-qty-number">{quantity}</span>
                        <button
                          className="menu-qty-btn"
                          onClick={() => increaseQuantity(cartItemId)}
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RestaurantMenu;
