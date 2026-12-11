import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ModalWindow from "./components/ModalWindow";

import Home from "./pages/Home";
import Women from "./pages/Women";
import Men from "./pages/Men";
import Accessories from "./pages/Accessories";
import Cart from "./pages/Cart";

import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  function handleAddToCart(product, quantity) {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...previousCart, { ...product, quantity }];
    });
  }

  function handleRemoveFromCart(productId) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== productId)
    );
  }

  function handleUpdateQuantity(productId, quantity) {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      )
    );
  }

  return (
    <div className="app">
      <Navbar cartCount={cartCount} />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/women"
            element={
              <Women
                onViewDetails={setSelectedProduct}
                onAddToCart={handleAddToCart}
              />
            }
          />

          <Route
            path="/men"
            element={
              <Men
                onViewDetails={setSelectedProduct}
                onAddToCart={handleAddToCart}
              />
            }
          />

          <Route
            path="/accessories"
            element={
              <Accessories
                onViewDetails={setSelectedProduct}
                onAddToCart={handleAddToCart}
              />
            }
          />

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onRemoveFromCart={handleRemoveFromCart}
                onUpdateQuantity={handleUpdateQuantity}
              />
            }
          />
        </Routes>
      </main>

      <ModalWindow
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default App;
