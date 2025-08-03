import React from "react";
import "../styles/ProductCard.css";

export default function ProductCard({ product }) {
  return (
    <article className="product-card" tabIndex={0}>
      <img
        src={product.image}
        alt={product.title}
        className="product-image"
        loading="lazy"
      />
      <h3 className="product-title">{product.title}</h3>
      <p className="product-price">${product.price.toFixed(2)}</p>
      <p className="product-description">{product.description}</p>
    </article>
  );
}
