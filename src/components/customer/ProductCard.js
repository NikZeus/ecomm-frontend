import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product = {}, onAddToCart }) => {
  // Defensive check for images and provide a placeholder
  const imageUrl =
    product.images && product.images.length > 0
      ? product.images[0]
      : "https://placehold.co/600x400?text=No+Image";

  return (
    <div className="product-card">
      <img src={imageUrl} alt={product.title || "Product"} className="product-image" />
      <div className="product-info">
        <h3 className="product-name">{product.title}</h3>
        <p className="product-category">{product.category.name}</p>
        <p className="product-price">€{product.price.toFixed(2)}</p>
        <button
          onClick={() => onAddToCart(product)}
          className="add-to-cart-btn"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
