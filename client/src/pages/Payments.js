import React, { useState } from "react";
import { Link } from "react-router-dom";

const CodIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="3" y="6" width="18" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M8 12h8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

const CardIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M3 10h18" stroke="currentColor" strokeWidth="1.8" />
    <path d="M7 15h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const UpiIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="6" y="3" width="12" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M10 7h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="12" cy="17" r="1" fill="currentColor" />
    <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const paymentOptions = [
  {
    id: "cod",
    title: "Cash on Delivery",
    subtitle: "Pay with cash when your order arrives.",
    icon: <CodIcon />
  },
  {
    id: "card",
    title: "Credit / Debit Card",
    subtitle: "Secure card payments with instant confirmation.",
    icon: <CardIcon />
  },
  {
    id: "upi",
    title: "UPI",
    subtitle: "Pay quickly using any UPI app.",
    icon: <UpiIcon />
  }
];

function Payments() {
  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [step, setStep] = useState("select");
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: ""
  });

  const cartItems = JSON.parse(localStorage.getItem("cart") || "[]");
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 499 ? 0 : 40;
  const tax = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + deliveryFee + tax;

  const cardNumberOnly = cardDetails.number.replace(/\s/g, "");
  const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
  const cvvRegex = /^\d{3}$/;
  const isCardFormValid =
    /^\d{12,19}$/.test(cardNumberOnly) &&
    expiryRegex.test(cardDetails.expiry) &&
    cvvRegex.test(cardDetails.cvv) &&
    cardDetails.name.trim().length >= 2;

  const handleContinue = () => {
    if (selectedMethod === "cod") {
      setStep("placed");
      return;
    }
    setStep("details");
  };

  const handleDonePayment = () => {
    if (selectedMethod === "card" && !isCardFormValid) {
      return;
    }
    setStep("placed");
  };

  return (
    <div className="container page-section">
      <div className="payments-wrap">
        <Link to="/cart" className="restaurant-back-btn">
          ← Back to Cart
        </Link>

        {step !== "placed" && (
          <div className="page-heading payments-heading">
            <h2>Choose Payment Method</h2>
            <p>Select your preferred mode to complete the checkout.</p>
          </div>
        )}

        {step === "select" && (
          <>
            <div className="payments-options">
              {paymentOptions.map((option) => (
                <label
                  key={option.id}
                  className={`payment-option-card ${
                    selectedMethod === option.id ? "active" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={option.id}
                    checked={selectedMethod === option.id}
                    onChange={() => setSelectedMethod(option.id)}
                  />
                  <span className="payment-icon">{option.icon}</span>
                  <span className="payment-content">
                    <strong>{option.title}</strong>
                    <small>{option.subtitle}</small>
                  </span>
                </label>
              ))}
            </div>
            <button className="confirm-payment-btn" onClick={handleContinue}>
              Continue Payment
            </button>
          </>
        )}

        {step === "details" && selectedMethod === "upi" && (
          <div className="payment-details-card">
            <h4>Scan QR to Pay</h4>
            <p>Use any UPI app to complete payment of ₹ {grandTotal}.</p>
            <img
              className="upi-qr-image"
              src={`https://quickchart.io/qr?text=${encodeURIComponent(
                `upi://pay?pa=smartbite@upi&pn=SmartBite&am=${grandTotal}&cu=INR`
              )}&size=220`}
              alt="UPI QR Code"
            />
            <button className="confirm-payment-btn" onClick={handleDonePayment}>
              Done
            </button>
          </div>
        )}

        {step === "details" && selectedMethod === "card" && (
          <div className="payment-details-card">
            <h4>Enter Card Details</h4>
            <div className="card-form-grid">
              <input
                type="text"
                placeholder="Card Number"
                value={cardDetails.number}
                onChange={(e) =>
                    setCardDetails((prev) => ({
                      ...prev,
                      number: e.target.value.replace(/[^\d\s]/g, "").slice(0, 19)
                    }))
                }
              />
              <div className="card-mini-row">
                <input
                  type="text"
                  placeholder="Valid Thru (MM/YY)"
                  value={cardDetails.expiry}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, "").slice(0, 4);
                      let formatted = digits;
                      if (digits.length >= 3) {
                        formatted = `${digits.slice(0, 2)}/${digits.slice(2)}`;
                      }
                      setCardDetails((prev) => ({ ...prev, expiry: formatted }));
                    }}
                />
                <input
                    type="password"
                    placeholder="CVV"
                    value={cardDetails.cvv}
                    onChange={(e) =>
                      setCardDetails((prev) => ({
                        ...prev,
                        cvv: e.target.value.replace(/\D/g, "").slice(0, 3)
                      }))
                    }
                />
              </div>
              <input
                type="text"
                placeholder="Cardholder Name"
                value={cardDetails.name}
                onChange={(e) =>
                  setCardDetails((prev) => ({ ...prev, name: e.target.value }))
                }
              />
            </div>
            <button
              className="confirm-payment-btn"
              onClick={handleDonePayment}
              disabled={!isCardFormValid}
            >
              Done
            </button>
          </div>
        )}

        {step === "placed" && (
          <div className="payment-success-card">
            <h4>Order placed successfully</h4>
            <p>Your payment was received and your order is confirmed.</p>
            <div className="cart-summary-lines payment-bill">
              <div className="summary-line">
                <span>Subtotal</span>
                <span>₹ {subtotal}</span>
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
                <span>Total Paid</span>
                <span>₹ {grandTotal}</span>
              </div>
            </div>
            <Link to="/restaurants" className="confirm-payment-btn">
              Order More
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Payments;
