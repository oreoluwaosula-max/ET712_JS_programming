function Cart({ cart, onRemoveFromCart, onUpdateQuantity }) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const taxRate = 0.0816;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  return (
    <section className="cart-page">

      <div className="cart-header">
        <p className="collection-subtitle">YOUR PROJECT ORDER</p>
        <h1>Shopping Bag</h1>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your shopping bag is empty.</h2>
          <p>Explore our collections and find something you love.</p>
        </div>
      ) : (
        <div className="cart-layout">

          <div className="cart-items">

            {cart.map((item) => (
              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />

                <div className="cart-item-info">

                  <h3>{item.name}</h3>

                  <p>${item.price.toFixed(2)}</p>

                  <label htmlFor={`cart-quantity-${item.id}`}>
                    Quantity:
                  </label>

                  <input
                    id={`cart-quantity-${item.id}`}
                    type="number"
                    min="1"
                    max="10"
                    value={item.quantity}
                    onChange={(event) =>
                      onUpdateQuantity(
                        item.id,
                        Math.max(
                          1,
                          Math.min(10, Number(event.target.value))
                        )
                      )
                    }
                  />

                  <button
                    className="remove-button"
                    onClick={() => onRemoveFromCart(item.id)}
                  >
                    Remove
                  </button>

                </div>

                <p className="cart-item-total">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

              </div>
            ))}

          </div>

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-line">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className="summary-line">
              <span>Sales Tax (8.16%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>

            <div className="summary-line summary-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

          </div>

        </div>
      )}

    </section>
  );
}

export default Cart;
