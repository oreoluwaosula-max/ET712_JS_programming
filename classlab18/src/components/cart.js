import '../App.css';

const Cart = ({ cart, removeFromCart, updateQuantity, clearCart }) => {
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <div className='cartsection'>
            <div className='cartheading'>
                <h1 className='carttitle'>Your Shopping Cart</h1>
                <button
                    type='button'
                    className='btn_reset'
                    onClick={clearCart}
                    disabled={cart.length === 0}
                >
                    Reset
                </button>
            </div>
            <p className={`cartcount ${itemCount === 0 ? 'cartcount--empty' : 'cartcount--active'}`} aria-live='polite'>
                Items in cart: <span key={itemCount}>{itemCount}</span>
            </p>
            <section className='cartcontainer'>
               {cart.length === 0 && (
                <p className='emptymsg'>
                     Your cart is empty.
                     </p>
)}

                {cart.map((item) => (
                    <div key={item.id} className='cartitem'>
                        <img src={item.image} alt={item.name} className='cartitemimage' />
                        <div className='cartitemdetails'>
                            <p className='cartitemname'>{item.name}</p>
                            <p className='cartitemprice'>${item.price.toFixed(2)} / lb</p>
                        </div>
                        <div className='cartitemquantity'>
                            <button
                                type='button'
                                className='btn_quantity'
                                onClick={() => updateQuantity(item.id, -1)}
                                disabled={item.quantity <= 1}
                                aria-label={`Decrease ${item.name} quantity`}
                            >
                                −
                            </button>
                            <p className={`quantityvalue ${item.quantity === 0 ? 'quantityvalue--empty' : 'quantityvalue--active'}`} aria-live='polite'>
                                Quantity: <span key={item.quantity}>{item.quantity}</span>
                            </p>
                            <button
                                type='button'
                                className='btn_quantity'
                                onClick={() => updateQuantity(item.id, 1)}
                                aria-label={`Increase ${item.name} quantity`}
                            >
                                +
                            </button>
                        </div>
                        <p className='cartitemtotal'>Total: ${(item.price * item.quantity).toFixed(2)}</p>
                        <button
                            type='button'
                            className='btn_remove'
                            onClick={() => removeFromCart(item.id)}
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default Cart;