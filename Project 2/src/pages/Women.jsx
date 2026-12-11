import { useState } from "react";
import { products } from "../data/products";
import Card from "../components/Card";

function Women({ onViewDetails, onAddToCart }) {
  const [searchTerm, setSearchTerm] = useState("");

  const womenProducts = products.filter(
    (product) => product.category === "women"
  );

  const filteredProducts = womenProducts.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="collection-page">

      <div className="collection-header">
        <p className="collection-subtitle">PROJECT COLLECTION</p>
        <h1>Women's Collection</h1>
        <p>Discover styles made for everyday confidence.</p>
      </div>

      <div className="collection-search">
        <input
          type="text"
          placeholder="Search women's products..."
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

export default Women;
