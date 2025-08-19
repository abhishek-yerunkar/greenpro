// src/Pages/ItemsPage.jsx
import React from "react";
import "./ItemsPage.css";
import { FaShoppingCart } from "react-icons/fa";

const items = [
  { name: "Plants", image: "/plants.jpg", price: "₹199" },
  { name: "Fertilizers", image: "/fertilizers.jpg", price: "₹149" },
  { name: "Gardening Tools", image: "/tools.jpg", price: "₹299" },
  { name: "Pots / Large Bags", image: "/pots.jpg", price: "₹99" },
  { name: "Seeds", image: "/seeds.jpg", price: "₹79" },
  { name: "Compost", image: "/compost.jpg", price: "₹129" },
];

function ItemsPage() {
  return (
    <div className="items-container">
      <div className="items-header">
        <h2>Shop Products</h2>
        <FaShoppingCart className="cart-icon" />
      </div>
      <div className="items-grid">
        {items.map((item, index) => (
          <div key={index} className="item-card">
            <img src={item.image} alt={item.name} className="item-image" />
            <div className="item-details">
              <p className="item-name">{item.name}</p>
              <p className="item-price">{item.price}</p>
              <button className="add-cart-btn">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ItemsPage;
