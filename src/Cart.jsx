import React from 'react'; // Used to import the React library.
import { useSelector, useDispatch } from 'react-redux'; // Used to access Redux store data and send actions to the store.
import {
  ClearCart, // Used to import the action for clearing all cart items.
  DecCount, // Used to import the action for decreasing item quantity.
  IncCount, // Used to import the action for increasing item quantity.
  removeFromCart // Used to import the action for removing a particular item from the cart.
} from './CartSlice'; // Used to import cart actions from the CartSlice file.

import './Cart.css'; // Used to import CSS styles for the Cart component.
import { toast, ToastContainer } from "react-toastify"; // Used to display toast notifications and their container.
import { QRCode } from 'react-qr-code'; // Used to generate a QR code for UPI payment.

function Cart() { // Used to create a Cart functional component.

  const dispatch = useDispatch(); // Used to send actions to the Redux store.
  const cart = useSelector(state => state.cart); // Used to access cart items from the Redux store.

  // Calculate total price
  const totalPrice = cart.reduce( // Used to calculate the total price of all cart items.
    (totalAmount, item) => totalAmount + (item.price * item.quantity), 0 // Used to multiply each item's price by its quantity and add all item totals.
  );

  // Delivery charge
  const deliveryCharge = cart.length > 0 ? 30 : 0; // Used to charge ₹30 for delivery when the cart is not empty, otherwise ₹0.

  // Grand total
  const grandTotal = totalPrice + deliveryCharge; // Used to calculate the final bill by adding the delivery charge to the total price.

  // Clear Cart
  return ( // Used to return JSX content to display on the webpage.
    <div className="cart-page"> {/* Used to create the main cart page container. */}

      <ToastContainer position="top-right" autoClose={2500} /> {/* Used to display notifications at the top-right corner and close them after 2.5 seconds. */}

      {/* Heading */}
      <div className="cart-heading"> {/* Used to create the cart heading section. */}
        <h1>🛒 My Cart</h1> {/* Used to display the My Cart heading. */}
        <p>Review your orders at KPRIT Cafeteria</p> {/* Used to display a message about reviewing orders. */}
      </div>

      {cart.length === 0 ? ( // Used to check whether the cart is empty.

        <div className="empty-cart"> {/* Used to display a message when the cart is empty. */}
          <h2>🛒 Your Cart is Empty!</h2> {/* Used to display the empty cart heading. */}
          <p>Please add some delicious food to your cart.</p> {/* Used to ask the user to add food items to the cart. */}
        </div>

      ) : ( // Used to display cart items when the cart is not empty.

        <div className="cart-container"> {/* Used to create a container for cart items and bill summary. */}

          {/* LEFT SIDE - ORDER DETAILS */}
          <div className="cart-items"> {/* Used to create the left section for displaying order details. */}

            <h2>Order Details</h2> {/* Used to display the order details heading. */}

            <button
                    onClick={() => { // Used to execute the following actions when the Clear Cart button is clicked.
                      dispatch(ClearCart()); // Used to send the ClearCart action to remove all items from the cart.
                      toast.error(`Cart was empty!......`); // Used to display an error-style notification after clearing the cart.
                    }}
                  >
                    Clear Cart
                  </button>

            {cart.map(item => ( // Used to loop through all cart items and display each item.

              <div className="cart-item" key={item.id}> {/* Used to create an individual cart item with a unique key. */}

                <img
                  src={item.image} // Used to display the image of the cart item.
                  alt={item.name} // Used to provide alternative text for the image.
                  className="cart-item-image" // Used to apply CSS styles to the cart item image.
                />

                <div className="cart-item-info"> {/* Used to create a section for displaying item information. */}

                  <h3>{item.name}</h3> {/* Used to display the food item name. */}

                  <p>Price: ₹{item.price}</p> {/* Used to display the price of one food item. */}

                  <h4>
                    Item Total: ₹{item.price * item.quantity} {/* Used to calculate and display the total price of that item based on its quantity. */}
                  </h4>

                </div>

                {/* QUANTITY CONTROLS */}
                <div className="quantity-controls"> {/* Used to create a section for controlling item quantity. */}

                  <button
                    onClick={() => { // Used to execute the following actions when the minus button is clicked.
                      dispatch(DecCount(item)); // Used to decrease the quantity of the selected item in the Redux store.
                      toast.warn(`${item.name} quantity decreased!`); // Used to display a warning notification when the quantity decreases.
                    }}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span> {/* Used to display the current quantity of the food item. */}

                  <button
                    onClick={() => { // Used to execute the following actions when the plus button is clicked.
                      dispatch(IncCount(item)); // Used to increase the quantity of the selected item in the Redux store.
                      toast.success(`${item.name} quantity increased!`); // Used to display a success notification when the quantity increases.
                    }}
                  >
                    +
                  </button>

                </div>

                {/* REMOVE BUTTON */}
                <button
                    onClick={() => { // Used to execute the following actions when the Remove button is clicked.
                      dispatch(removeFromCart(item)); // Used to remove the selected food item from the cart.
                      toast.error(`${item.name} removed from cart successfully!`); // Used to display a notification after removing the item.
                    }}
                  >
                    Remove
                  </button>

              </div>

            ))}

          </div>


          {/* RIGHT SIDE - BILL SUMMARY */}
          <div className="cart-summary"> {/* Used to create the right section for displaying the bill summary. */}

            <h2>Bill Summary</h2> {/* Used to display the bill summary heading. */}

            <div className="summary-row"> {/* Used to create a row for displaying the total price. */}
              <span>Price</span> {/* Used to display the Price label. */}
              <span>₹{totalPrice}</span> {/* Used to display the calculated total price. */}
            </div>

            <div className="summary-row"> {/* Used to create a row for displaying the delivery charge. */}
              <span>Delivery Charge</span> {/* Used to display the delivery charge label. */}
              <span>₹{deliveryCharge}</span> {/* Used to display the delivery charge amount. */}
            </div>

            <div className="summary-row grand-total"> {/* Used to create a row for displaying the final bill amount. */}
              <span>Grand Total</span> {/* Used to display the Grand Total label. */}
              <span>₹{grandTotal}</span> {/* Used to display the final amount including delivery charges. */}
            </div>

            <h2>Pay Here...!!!!!!</h2> {/* Used to display the payment heading. */}
            <h3>The total Amount : {grandTotal} </h3> {/* Used to display the final amount to be paid. */}

            <QRCode value = {`upi://pay?pa=8977186631@ibl&pn=CAFETERIA&am=${grandTotal.toFixed(2)}&cu=INR`}></QRCode> {/* Used to generate a UPI payment QR code containing the payment ID, cafeteria name, amount and currency. */}


            <button
              className="checkout-btn" // Used to apply CSS styles to the Place Order button.
              onClick={() => alert("Order placed successfully!")} // Used to display an order success message when the button is clicked.
            >
              Place Order →
            </button>

          </div>

        </div>

      )}

      {/* FOOTER */}
      <footer className="cart-footer"> {/* Used to create the footer section at the bottom of the cart page. */}
        <h3>KPRIT Cafeteria</h3> {/* Used to display the cafeteria name. */}
        <p>Good Food | Great Taste | Happy Campus</p> {/* Used to display the cafeteria slogan. */}
        <p>© 2026 KPRIT Cafeteria</p> {/* Used to display the copyright information. */}
      </footer>

    </div>
  );
}

export default Cart; // Used to export the Cart component so it can be imported into other files.