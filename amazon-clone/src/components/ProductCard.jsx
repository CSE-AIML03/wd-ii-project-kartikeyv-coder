import React from "react";
import "./ShopSection.css";

function ProductCard({ title, image, text, items, seeMoreLink }) {
  return (
    <div className="box1">
      <div className="box01-content">
        <h2>{title}</h2>

        {/* 1. QUAD CARD CONDITION: If an items array exists, map over the 4 items */}
        {items && items.length > 0 ? (
          <div className="quad-grid-container">
            {items.map((item, index) => (
              <div key={index} className="c-bg-image-01">
                <div
                  className="box-image-mini"
                  style={{ backgroundImage: `url(${item.img})` }}
                ></div>
                <p className="item-label">{item.label}</p>
              </div>
            ))}
          </div>
        ) : (
          /* 2. SINGLE IMAGE CONDITION: Fallback layout if it's just a single product card */
          <div className="single-product-container">
            <div
              className="box-image1"
              style={{ backgroundImage: `url(${image})` }}
            ></div>
            <p className="single-text">{text}</p>
          </div>
        )}

        {/* Dynamic bottom link */}
        <a href={seeMoreLink || "#"} className="box1-style">
          {items ? "See all offers" : "See more"}
        </a>
      </div>
    </div>
  );
}

export default ProductCard;