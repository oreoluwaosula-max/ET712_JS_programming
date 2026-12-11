import { useState } from "react";
import { products } from "../data/products";
import Card from "../components/Card";

function Men({ onViewDetails, onAddToCart }) {
  const [searchTerm, setSearchTerm] = useState("");

  const menProducts = products.filter(
    (product) => product.category === "men"
  );

  const filteredProducts = menProducts.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="collection-page">

      <div className="collection-header">
        <p className="collection-subtitle">PROJECT COLLECTION</p>
        <h1>Men's Collection</h1>
        <p>Explore modern essentials and timeless everyday styles.</p>
      </div>

      <div className="collection-search">
        <input
          type="text"
          placeholder="Search men's products..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Card
              key={product.id}
              product={product}
              onViewDetails={onViewDetails}
              onAddToCart={onAddToCart}
            />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>

    </section>
  );
}

export default Men;
