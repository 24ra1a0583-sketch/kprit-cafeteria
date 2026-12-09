
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from './CartSlice';
import './NonVeg.css';

function NonVeg() {

  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);

  const items = [
    {
      id: 101,
      name: "Chicken Biryani",
      price: 150,
      rating: "4.5",
      time: "20-25 min",
      image: "https://images.openai.com/static-rsc-4/5cOfZ8zGj-R5Qt_miVa6IusLT1087JJVDKJF5i7Y4NjGFZWxOaaSs19Tnd45jfEu2qR-nbPeNt0U7dX6iV3h-3tbyrt3xoLXQdQmWZK5ELNfH7eZDezU9rnSqH3c-dSHS1Bf92NMKiTsSXOLI_AIm8aSp4bHW-i9kkTYL6gFWPYgaAjU9pgTYI0JRo8h9e5_?purpose=fullsize",
      desc: "Delicious chicken biryani with authentic spices."
    },
    {
      id: 102,
      name: "Chicken 65",
      price: 130,
      rating: "4.4",
      time: "15-20 min",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
      desc: "Crispy and spicy fried chicken pieces."
    },
    {
      id: 103,
      name: "Chicken Fried Rice",
      price: 120,
      rating: "4.3",
      time: "15-20 min",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600",
      desc: "Tasty fried rice with chicken and vegetables."
    },
    {
      id: 104,
      name: "Chicken Curry",
      price: 140,
      rating: "4.5",
      time: "20-25 min",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600",
      desc: "Traditional chicken curry with rich gravy."
    },
    {
      id: 105,
      name: "Fish Fry",
      price: 160,
      rating: "4.2",
      time: "20-25 min",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600",
      desc: "Fresh fish marinated with special spices."
    },
    {
      id: 106,
      name: "Egg Fried Rice",
      price: 90,
      rating: "4.3",
      time: "15-20 min",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
      desc: "Hot and delicious egg fried rice."
    }
  ];

  // Get quantity from Redux cart
  const getQuantity = (id) => {
    return cart.find(item => item.id === id)?.quantity || 0;
  };

  // Total cart items
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  // Total cart price
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <div className="nonveg-page">

      {/* Restaurant Header */}
      <header className="nonveg-header">
        <h1>KPRIT Cafeteria</h1>
        <p>Delicious Food | Quality Taste | Happy Students</p>

        <div className="nonveg-details">
          <span>⭐ 4.5 Rating</span>
          <span>🕒 15-30 min</span>
          <span>📍 KPRIT Campus</span>
        </div>
      </header>

      {/* Menu Heading */}
      <div className="nonveg-menu-heading">
        <h2>Non-Vegetarian Menu 🍗</h2>
        <p>Enjoy our delicious non-vegetarian dishes</p>
      </div>

      {/* Food Cards */}
      <div className="nonveg-container">

        {items.map(item => (
          <div className="nonveg-card" key={item.id}>

            <div className="nonveg-image">
              <img src={item.image} alt={item.name} />

              <span className="nonveg-badge">
                🔴 NON-VEG
              </span>
            </div>

            <div className="nonveg-info">

              <div className="nonveg-title-row">
                <h3>{item.name}</h3>

                <span className="nonveg-rating">
                  ⭐ {item.rating}
                </span>
              </div>

              <p className="nonveg-desc">{item.desc}</p>

              <div className="nonveg-food-details">
                <span>₹{item.price}</span>
                <span>🕒 {item.time}</span>
              </div>

              {/* Add To Cart Button */}
              <div className="nonveg-action">
                <button
                  className="nonveg-add-btn"
                  onClick={() => dispatch(addToCart(item))}
                >
                  ADD TO CART
                </button>
              </div>

              {/* Item Quantity and Total */}
              {getQuantity(item.id) > 0 && (
                <p className="nonveg-item-total">
                  Quantity: {getQuantity(item.id)} |
                  Item Total: ₹{item.price * getQuantity(item.id)}
                </p>
              )}

            </div>
          </div>
        ))}

      </div>

      {/* Cart Summary */}
      {totalItems > 0 && (
        <div className="nonveg-cart-bar">

          <div>
            <h3>{totalItems} Items Added</h3>
            <p>Total Amount: ₹{totalPrice}</p>
          </div>

          <button onClick={() =>
            alert(
              `Your cart has ${totalItems} items. Total: ₹${totalPrice}`
            )
          }>
            View Cart →
          </button>

        </div>
      )}

      {/* Footer */}
      <footer className="nonveg-footer">
        <h3>KPRIT Cafeteria</h3>
        <p>Good Food | Great Taste | Happy Campus</p>
        <p>© 2026 KPRIT Cafeteria</p>
      </footer>

    </div>
  );
}

export default NonVeg;
