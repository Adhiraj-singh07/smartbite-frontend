import React, { useState } from "react";
import { Link } from "react-router-dom";

function Cart({ cartItems, increaseQuantity, decreaseQuantity }) {
  const [removingId, setRemovingId] = useState(null);

  // Handle decrease with animation if quantity goes to zero
  const handleDecrease = (id) => {
    const item = cartItems.find((i) => i.id === id);

    if (item.quantity === 1) {
      // Start removal animation
      setRemovingId(id);

      setTimeout(() => {
        decreaseQuantity(id); // Actually remove from cart
        setRemovingId(null);
      }, 300); // match CSS animation duration
    } else {
      decreaseQuantity(id); // Just decrease quantity
    }
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryFee = total > 499 ? 0 : 40;
  const tax = Math.round(total * 0.05);
  const grandTotal = total + deliveryFee + tax;

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Your Cart</h2>
        <p>{itemCount} item(s) ready to checkout</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h4>Your cart is empty</h4>
          <p>Add your favorite dishes and come back here.</p>
          <Link to="/restaurants" className="shop-btn">
            Browse Restaurants
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className={`cart-item ${removingId === item.id ? "removing" : ""}`}
              >
                <div className="item-details">
                  <h5>{item.name}</h5>
                  <p>₹ {item.price} each</p>
                </div>

                {/* Quantity controls */}
                <div className="quantity-controls">
                  <button
                    className="qty-btn"
                    onClick={() => handleDecrease(item.id)}
                  >
                    −
                  </button>
                  <span className="qty-number">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => increaseQuantity(item.id)}
                  >
                    +
                  </button>
                </div>

                <div className="item-total">
                  ₹ {item.price * item.quantity}
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="cart-summary-lines">
              <div className="summary-line">
                <span>Subtotal</span>
                <span>₹ {total}</span>
              </div>
              <div className="summary-line">
                <span>Delivery Fee</span>
                <span>{deliveryFee === 0 ? "FREE" : `₹ ${deliveryFee}`}</span>
              </div>
              <div className="summary-line">
                <span>Taxes & Charges</span>
                <span>₹ {tax}</span>
              </div>
              <div className="summary-line total-line">
                <span>Grand Total</span>
                <span>₹ {grandTotal}</span>
              </div>
            </div>
            <Link to="/payments" className="checkout-btn">
              Proceed to Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
