import { useState } from "react";
import {
  FaMinus,
  FaPlus,
  FaCreditCard,
  FaMoneyBillWave,
  FaBell,
  FaBars,
} from "react-icons/fa";
import { MdHome, MdShoppingCart, MdPerson } from "react-icons/md";
import "./CheckoutPage.css";

export default function CheckoutPage() {
  const [cart, setCart] = useState([
    {
      id: 1,
      name: "Mini Succulent Plant",
      category: "Indoor Plants",
      price: 12.99,
      quantity: 1,
      image: "/succulent.jpg",
    },
    {
      id: 2,
      name: "Bonsai Tree",
      category: "Decorative Plants",
      price: 45.0,
      quantity: 1,
      image: "/mini bonsai.jpg",
    },
    {
      id: 3,
      name: "Snake Plant",
      category: "Indoor Plants",
      price: 22.5,
      quantity: 1,
      image: "/snake.jpeg",
    },
    {
      id: 4,
      name: "Aloe Vera",
      category: "Medicinal Plants",
      price: 15.75,
      quantity: 1,
      image: "/aloevera.jpg",
    },
    {
      id: 5,
      name: "Lavender Pot",
      category: "Outdoor Plants",
      price: 18.0,
      quantity: 1,
      image: "/lavender.jpg",
    },
    {
      id: 6,
      name: "Peace Lily",
      category: "Flowering Plants",
      price: 28.5,
      quantity: 1,
      image: "/peace.jpg",
    },
  ]);

  const [payment, setPayment] = useState("card");

  const handleQuantity = (id, type) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                type === "inc"
                  ? item.quantity + 1
                  : item.quantity > 1
                  ? item.quantity - 1
                  : 1,
            }
          : item
      )
    );
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal > 50 ? 5 : 0;
  const delivery = subtotal > 0 ? 4.99 : 0;
  const total = (subtotal - discount + delivery).toFixed(2);

  return (
    <div className="checkout-page">
      {/* Top Bar */}
      <div className="top-bar">
        <FaBars className="icon left-icon" />

        <div className="logo-container">
          <img src="/greengenie logo.jpeg" alt="Logo" className="logo" />
          <span className="logo-text">GreenGenie</span>
        </div>

        <FaBell className="icon right-icon" />
      </div>

      {/* Page Title */}
      <div className="page-title">Checkout</div>

      {/* Empty Cart */}
      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty 🌱</p>
          <button className="checkout-btn">Continue Shopping</button>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          <div className="checkout-items">
            {cart.map((item) => (
              <div key={item.id} className="checkout-item">
                <img src={item.image} alt={item.name} className="item-img" />
                <div className="item-details">
                  <div className="item-header">
                    <span className="item-name">{item.name}</span>
                    <span className="item-price">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                  <div className="item-category">{item.category}</div>
                  <div className="item-actions">
                    <div className="quantity-control">
                      <FaMinus
                        className="qty-icon"
                        onClick={() => handleQuantity(item.id, "dec")}
                      />
                      <span>{item.quantity}</span>
                      <FaPlus
                        className="qty-icon"
                        onClick={() => handleQuantity(item.id, "inc")}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Coupon */}
          <div className="coupon-section">
            <input type="text" placeholder="Enter coupon code" />
            <button className="apply-btn">Apply</button>
          </div>

          {/* Delivery Info */}
          <div className="delivery-section">
            <span className="delivery-info">Delivery in 2-4 days</span>
            <small>
              Shipped by <span>GreenGenie Plants</span>
            </small>
          </div>

          {/* Payment Method */}
          <div className="delivery-section">
            <span className="delivery-info">Payment Method</span>
            <div className="payment-options">
              <button
                className={payment === "card" ? "payment-btn active" : "payment-btn"}
                onClick={() => setPayment("card")}
              >
                <FaCreditCard /> Card
              </button>
              <button
                className={payment === "cash" ? "payment-btn active" : "payment-btn"}
                onClick={() => setPayment("cash")}
              >
                <FaMoneyBillWave /> Cash
              </button>
            </div>
          </div>

          {/* Price Summary */}
          <div className="delivery-section">
            <div className="price-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="price-row">
              <span>Discount</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
            <div className="price-row">
              <span>Delivery</span>
              <span>${delivery.toFixed(2)}</span>
            </div>
          </div>
        </>
      )}

      {/* Checkout Bar */}
      <div className="checkout-bar">
        <span className="total-price">${total}</span>
        <button className="checkout-btn">Checkout</button>
      </div>

      {/* Bottom Navigation */}
      <div className="bottom-nav">
        <MdHome />
        <MdShoppingCart className="active" />
        <MdPerson />
      </div>
    </div>
  );
}
