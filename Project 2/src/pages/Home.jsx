
import { Link } from "react-router-dom";
import { products } from "../data/products";

function Home() {
  const featuredProducts = [
    ...products.filter((p) => p.category === "women").slice(0, 2),
    ...products.filter((p) => p.category === "men").slice(0, 2),
    ...products.filter((p) => p.category === "accessories").slice(0, 2),
  ];

  return (
    <main className="home">
      {/* DISCOUNT BANNER */}
      <section className="discount-banner">
        <div className="discount-content">
          <p>EXCLUSIVE OFFER</p>
          <h2>20% OFF</h2>
          <h3>YOUR NEXT FASHION FAVORITE</h3>
          <p>
            Enjoy 20% off your purchase.
            Use code <strong>Eléve20</strong> at checkout.
          </p>
          <Link to="/women" className="discount-button">
            SHOP THE SALE
          </Link>
        </div>
      </section>

      {/* NEW COLLECTION */}
      <section className="collections-section">
        <div className="section-heading">
          <p>DISCOVER YOUR STYLE</p>
          <h2>NEW COLLECTION</h2>
          <span>Explore our latest fashion favorites.</span>
        </div>

        <div className="product-grid">
          {featuredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <Link
                to={`/${product.category}`}
                className="product-image-link"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </Link>

              <div className="product-info">
                <p className="product-category">
                  {product.category.toUpperCase()}
                </p>

                <h4>{product.name}</h4>

                <p className="product-price">
                  ${Number(product.price).toFixed(2)}
                </p>

                <Link
                  to={`/${product.category}`}
                  className="product-shop-link"
                >
                  SHOP NOW
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="collection-button-wrapper">
          <Link to="/women" className="collection-button">
            EXPLORE COLLECTION
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
