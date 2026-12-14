
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  ClearCart,
  DecCount,
  IncCount,
  removeFromCart
} from './CartSlice';

import './Cart.css';
import { toast, ToastContainer } from "react-toastify";

function Cart() {

  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);

  // Calculate total price
  const totalPrice = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity, 0
  );

  // Delivery charge
  const deliveryCharge = cart.length > 0 ? 30 : 0;

  // Grand total
  const grandTotal = totalPrice + deliveryCharge;

  // Clear Cart
  return (
    <div className="cart-page">

      <ToastContainer position="top-right" autoClose={2500} />

      {/* Heading */}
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

          {/* LEFT SIDE - ORDER DETAILS */}
          <div className="cart-items">

            <h2>Order Details</h2>

            <button
                    onClick={() => {
                      dispatch(ClearCart());
                      toast.error(`Cart was empty!......`);
                    }}
                  >
                    Clear Cart
                  </button>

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

                  <h4>
                    Item Total: ₹{item.price * item.quantity}
                  </h4>

                </div>

                {/* QUANTITY CONTROLS */}
                <div className="quantity-controls">

                  <button
                    onClick={() => {
                      dispatch(DecCount(item));
                      toast.warn(`${item.name} quantity decreased!`);
                    }}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => {
                      dispatch(IncCount(item));
                      toast.success(`${item.name} quantity increased!`);
                    }}
                  >
                    +
                  </button>

                </div>

                {/* REMOVE BUTTON */}
                <button
                    onClick={() => {
                      dispatch(removeFromCart(item));
                      toast.error(`${item.name} removed from cart successfully!`);
                    }}
                  >
                    Remove
                  </button>

              </div>

            ))}

          </div>


          {/* RIGHT SIDE - BILL SUMMARY */}
          <div className="cart-summary">

            <h2>Bill Summary</h2>

            <div className="summary-row">
              <span>Price</span>
              <span>₹{totalPrice}</span>
            </div>

            <div className="summary-row">
              <span>Delivery Charge</span>
              <span>₹{deliveryCharge}</span>
            </div>

            <div className="summary-row grand-total">
              <span>Grand Total</span>
              <span>₹{grandTotal}</span>
            </div>

            <button
              className="checkout-btn"
              onClick={() => alert("Order placed successfully!")}
            >
              Place Order →
            </button>

          </div>

        </div>

      )}

      {/* FOOTER */}
      <footer className="cart-footer">
        <h3>KPRIT Cafeteria</h3>
        <p>Good Food | Great Taste | Happy Campus</p>
        <p>© 2026 KPRIT Cafeteria</p>
      </footer>

    </div>
  );
}

export default Cart;
