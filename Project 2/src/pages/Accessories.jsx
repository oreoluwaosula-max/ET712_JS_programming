import { useState } from "react";
import { products } from "../data/products";
import Card from "../components/Card";

function Accessories({ onViewDetails, onAddToCart }) {
  const [searchTerm, setSearchTerm] = useState("");

  const accessoryProducts = products.filter(
    (product) => product.category === "accessories"
  );

  const filteredProducts = accessoryProducts.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="collection-page">

      <div className="collection-header">
        <p className="collection-subtitle">PROJECT COLLECTION</p>
        <h1>Accessories</h1>
        <p>Complete your look with the perfect finishing touches.</p>
      </div>

      <div className="collection-search">
        <input
          type="text"
          placeholder="Search accessories..."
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

export default Accessories;
