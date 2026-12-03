
import './App.css';
import Productlist from './components/productlist';
import { useState } from 'react';
import Cart from './components/cart';

function App() {
  const [cart, setCart] = useState([]);

  // Add products to cart
  const addToCart = (product) => {
    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, 9) }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Remove a product from cart
  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  // Increase or decrease quantity
  const updateQuantity = (productId, change) => {
    setCart(
      cart.map((item) => {
        if (item.id === productId) {
          return {
            ...item,
            quantity: Math.min(9, Math.max(1, item.quantity + change))
          };
        }
        return item;
      })
    );
  };

  // Clear the entire cart
  const clearCart = () => {
    setCart([]);
  };

  return (
    <div className="App">
      <h1 className="apptitle">Welcome to Ore-Oluwa Market</h1>

      <Productlist addToCart={addToCart} />

      <Cart
        cart={cart}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        clearCart={clearCart}
      />
    </div>
  );
}

export default App;
