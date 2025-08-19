import React, { useState } from "react";
import {
  FaArrowLeft,
  FaShoppingCart,
  FaHome,
  FaHeart,
  FaUser,
  FaSeedling
} from "react-icons/fa";
import "./PayCard.css";

const PayCard = () => {
  const [method, setMethod] = useState("credit");

  return (
    <div className="paycard-page">
      {/* Top Bar */}
      <div className="top-bar">
        <button className="back-btn" aria-label="Go back">
          <FaArrowLeft />
        </button>
        <h1 className="logo-text">GreenGenie</h1>
        <button className="cart-btn" aria-label="View cart">
          <FaShoppingCart className="cart-icon" />
        </button>
      </div>

      {/* Checkout Card */}
      <div className="checkout-card">
        <h2 className="checkout-title">Checkout details</h2>

        {/* Payment Summary */}
        <div className="payment-summary">
          <span className="label">For payment:</span>
          <p className="amount">$72.60</p>
          <span className="note">Including VAT (21%)</span>
        </div>

        {/* Payment Method Buttons */}
        <div className="payment-methods">
          <button
            className={`method-btn ${method === "credit" ? "active" : ""}`}
            onClick={() => setMethod("credit")}
          >
            Credit card
          </button>
          <button
            className={`method-btn apple ${method === "apple" ? "active" : ""}`}
            onClick={() => setMethod("apple")}
          >
             Apple Pay
          </button>
        </div>

        {/* Form Fields */}
        {method === "credit" && (
          <form className="payment-form">
            <input
              type="text"
              placeholder="0000 0000 0000 0000"
              maxLength="19"
            />
            <input type="text" placeholder="ex. David Kim" />
            <div className="row">
              <input type="text" placeholder="MM/YY" maxLength="5" />
              <input type="text" placeholder="CVV/CVC" maxLength="4" />
            </div>
          </form>
        )}

        {/* Submit Button */}
        <button className="pay-btn">
          {method === "apple" ? "Pay with Apple Pay" : "Pay for the order"}
        </button>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <FaHome />
        <FaHeart />
        <FaShoppingCart />
        <FaSeedling />
        <FaUser />
      </div>
    </div>
  );
};

export default PayCard;
