import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from './CartSlice';
import './Veg.css';

function Veg() {

  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart);

  const items = [
    {
      id: 1,
      name: "Veg Biryani",
      price: 120,
      rating: "4.5",
      time: "20-25 min",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600",
      desc: "Delicious vegetable biryani with authentic spices."
    },
    {
      id: 2,
      name: "Masala Dosa",
      price: 60,
      rating: "4.3",
      time: "15-20 min",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600",
      desc: "Crispy dosa served with chutney and sambar."
    },
    {
      id: 3,
      name: "Paneer Butter Masala",
      price: 150,
      rating: "4.6",
      time: "20-25 min",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
      desc: "Soft paneer cooked in creamy tomato gravy."
    },
    {
      id: 4,
      name: "Veg Fried Rice",
      price: 100,
      rating: "4.2",
      time: "15-20 min",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600",
      desc: "Fresh vegetables mixed with tasty rice."
    },
    {
      id: 5,
      name: "Idli Sambar",
      price: 40,
      rating: "4.4",
      time: "10-15 min",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600",
      desc: "Soft idlis served with hot sambar."
    },
    {
      id: 6,
      name: "Chole Bhature",
      price: 90,
      rating: "4.5",
      time: "20-25 min",
      image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=600",
      desc: "Spicy chickpeas served with fluffy bhature."
    }
  ];

  // Get item quantity from Redux cart
  const getQuantity = (id) => {
    return cart.find(item => item.id === id)?.quantity || 0;
  };

  // Calculate total cart items
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  // Calculate total cart price
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  return (
    <div className="zomato-page">

      {/* Restaurant Header */}
      <div className="restaurant-header">
        <h1>KPRIT Cafeteria</h1>
        <p>Delicious Food, Happy Students!</p>

        <div className="restaurant-details">
          <span>⭐ 4.5 Rating</span>
          <span>🕒 15-30 min</span>
          <span>📍 KPRIT Campus</span>
        </div>
      </div>

      {/* Menu Heading */}
      <div className="menu-heading">
        <h2>Pure Veg Menu 🥗</h2>
        <p>Explore our delicious vegetarian dishes</p>
      </div>

      {/* Food Cards */}
      <div className="zomato-container">

        {items.map(item => (
          <div className="zomato-card" key={item.id}>

            <div className="food-image">
              <img src={item.image} alt={item.name} />

              <span className="veg-badge">
                🟢 PURE VEG
              </span>
            </div>

            <div className="food-info">

              <div className="food-title">
                <h3>{item.name}</h3>

                <span className="rating">
                  ⭐ {item.rating}
                </span>
              </div>

              <p className="food-desc">
                {item.desc}
              </p>

              <div className="food-details">
                <span>₹{item.price}</span>
                <span>🕒 {item.time}</span>
              </div>

              {/* Add To Cart Button */}
              <div className="food-action">
                <button
                  className="add-btn"
                  onClick={() => dispatch(addToCart(item))}
                >
                  ADD TO CART
                </button>
              </div>

              {/* Item Quantity and Total */}
              {getQuantity(item.id) > 0 && (
                <p className="item-total">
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
        <div className="cart-bar">

          <div>
            <h3>{totalItems} Items Added</h3>
            <p>Total Amount: ₹{totalPrice}</p>
          </div>

          <button
            onClick={() =>
              alert(
                `Your cart has ${totalItems} items. Total: ₹${totalPrice}`
              )
            }
          >
            View Cart →
          </button>

        </div>
      )}

      {/* Footer */}
      <footer className="zomato-footer">
        <h3>KPRIT Cafeteria</h3>
        <p>Good Food | Great Taste | Happy Campus</p>
        <p>© 2026 KPRIT Cafeteria</p>
      </footer>

    </div>
  );
}

export default Veg;
