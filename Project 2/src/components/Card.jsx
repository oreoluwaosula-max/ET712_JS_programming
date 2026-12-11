import { useState } from "react";

function Card({ product, onViewDetails, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  function handleAddToCart() {
    onAddToCart(product, quantity);
    setQuantity(1);
  }

  return (
    <div className="product-card">

      <div
        className="product-image-container"
        onClick={() => onViewDetails(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />
      </div>

      <div className="product-info">

        <h3 onClick={() => onViewDetails(product)}>
          {product.name}
        </h3>

        <p className="product-description">
          {product.description}
        </p>

        <p className="product-price">
          ${product.price.toFixed(2)}
        </p>

        <div className="quantity-control">
          <label htmlFor={`quantity-${product.id}`}>
            Quantity:
          </label>

          <input
            id={`quantity-${product.id}`}
            type="number"
            min="1"
            max="10"
            value={quantity}
            onChange={(event) =>
              setQuantity(Math.max(1, Math.min(10, Number(event.target.value))))
            }
          />
        </div>

        <div className="product-actions">

          <button
            className="details-button"
            onClick={() => onViewDetails(product)}
          >
            View Details
          </button>

          <button
            className="add-cart-button"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>

        </div>

      </div>
    </div>
  );
}

export default Card;
