
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart } from './CartSlice';
import './Cart.css';

function Cart() {

  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <div className="cart-page">

      <div className="cart-heading">
        <h1>🛒 My Cart</h1>
        <p>Review your orders at KPRIT Cafeteria</p>
      </div>

      {cart.length === 0 ? (

        <div className="empty-cart">
          <h2>🛒 Your Cart is Empty!</h2>
          <p>Please add some delicious food to your cart.</p>
        </div>

      ) : (

        <div className="cart-container">

          {/* Order Details */}
          <div className="cart-items">

            <h2>Order Details</h2>

            {cart.map(item => (

              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />

                <div className="cart-item-info">

                  <h3>{item.name}</h3>

                  <p>Price: ₹{item.price}</p>

                  <p>Quantity: {item.quantity}</p>

                  <h4>
                    Item Total: ₹{item.price * item.quantity}
                  </h4>

                </div>

                <button
                className="remove-btn" onClick={() => {
                  if (window.confirm(`Are you sure you want to remove ${item.name} from your cart?`)) {
                    dispatch(removeFromCart(item.id));
                    alert(`${item.name} removed from cart successfully!`);
                  }
                }
              }
              title="Remove item"
              >
                Remove
                </button>
              </div>

            ))}

          </div>

          {/* Bill Summary */}
          <div className="cart-summary">

            <h2>Bill Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="summary-row">
              <span>Total Products</span>
              <span>{cart.length}</span>
            </div>

            <div className="summary-row grand-total">
              <span>Grand Total</span>
              <span>₹{totalPrice}</span>
            </div>

            <button
              className="checkout-btn"
              onClick={() => alert("Order placed successfully!")}
            >
              Place Order
            </button>

          </div>

        </div>

      )}

      {/* Footer */}
      <footer className="cart-footer">
        <h3>KPRIT Cafeteria</h3>
        <p>Good Food | Great Taste | Happy Campus</p>
        <p>© 2026 KPRIT Cafeteria</p>
      </footer>

    </div>
  );
}

export default Cart;
