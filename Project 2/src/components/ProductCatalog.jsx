import { useState } from "react";
import Card from "./Card";
import ModalWindow from "./ModalWindow";

function ProductCatalog({ title, products, onAddToCart }) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  function handleViewDetails(product) {
    setSelectedProduct(product);
  }

  function handleCloseModal() {
    setSelectedProduct(null);
  }

  return (
    <div className="product-catalog">

      <section className="catalog-heading">
        <h1>{title}</h1>
        <p>Discover your next favorite look.</p>
      </section>

      <div className="product-grid">
        {products.map((product) => (
          <Card
            key={product.id}
            product={product}
            onViewDetails={handleViewDetails}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      <ModalWindow
        product={selectedProduct}
        onClose={handleCloseModal}
      />

    </div>
  );
}

export default ProductCatalog;
