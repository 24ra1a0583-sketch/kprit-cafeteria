
import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import './Beverages.css';

import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Beverages() {

  const dispatch = useDispatch();

  const items = [
    // Coffee
    {
      id: 201,
      name: "Hot Coffee",
      category: "COFFEE",
      price: 30,
      rating: "4.5",
      time: "5 min",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600",
      desc: "Freshly brewed hot coffee with rich aroma."
    },
    {
      id: 202,
      name: "Cold Coffee",
      category: "COFFEE",
      price: 60,
      rating: "4.6",
      time: "5 min",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
      desc: "Refreshing chilled coffee with creamy milk."
    },

    // Tea
    {
      id: 203,
      name: "Tea",
      category: "TEA",
      price: 20,
      rating: "4.5",
      time: "5 min",
      image: "data:image/jpeg;base64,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",
      desc: "Traditional Indian tea."
    },
    {
      id: 204,
      name: "Green Tea",
      category: "TEA",
      price: 25,
      rating: "4.3",
      time: "5 min",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600",
      desc: "Light and refreshing green tea."
    },

    // Cool Drinks
    {
      id: 205,
      name: "Coca-Cola",
      category: "COOL DRINK",
      price: 40,
      rating: "4.5",
      time: "2 min",
      image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600",
      desc: "Chilled fizzy drink for instant refreshment."
    },
    {
      id: 206,
      name: "Lemon Soda",
      category: "COOL DRINK",
      price: 35,
      rating: "4.4",
      time: "3 min",
      image: "data:image/jpeg;base64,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",
      desc: "Refreshing lemon soda with a tangy taste."
    },

    // Fruit Juices
    {
      id: 207,
      name: "Orange Juice",
      category: "FRUIT JUICE",
      price: 50,
      rating: "4.6",
      time: "5 min",
      image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
      desc: "Fresh orange juice with natural sweetness."
    },
    {
      id: 208,
      name: "Watermelon Juice",
      category: "FRUIT JUICE",
      price: 45,
      rating: "4.5",
      time: "5 min",
      image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=600",
      desc: "Cool and refreshing watermelon juice."
    },
    {
      id: 209,
      name: "Mixed Fruit Juice",
      category: "FRUIT JUICE",
      price: 60,
      rating: "4.7",
      time: "5 min",
      image: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=600",
      desc: "Delicious combination of fresh seasonal fruits."
    }
  ];

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart successfully!`);
  };

  return (
    <div className="beverage-page">

      <ToastContainer
        position="top-center"
        autoClose={2000}
      />

      {/* Menu Heading */}
      <div className="beverage-heading">
        <h2>Refreshing Beverages 🥤</h2>
        <p>Enjoy our delicious coffees, teas, cool drinks and fresh juices</p>
      </div>

      {/* Beverage Cards */}
      <div className="beverage-container">

        {items.map(item => (
          <div className="beverage-card" key={item.id}>

            <div className="beverage-image">
              <img src={item.image} alt={item.name} />

              <span className="beverage-badge">
                {item.category}
              </span>
            </div>

            <div className="beverage-info">

              <div className="beverage-title">
                <h3>{item.name}</h3>

                <span className="beverage-rating">
                  ⭐ {item.rating}
                </span>
              </div>

              <p className="beverage-desc">
                {item.desc}
              </p>

              <div className="beverage-details">
                <span>₹{item.price}</span>
                <span>🕒 {item.time}</span>
              </div>

              {/* Add To Cart */}
              <div className="beverage-action">
                <button
                  className="beverage-add-btn"
                  onClick={() => handleAddToCart(item)}
                >
                  ADD TO CART
                </button>
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* Footer */}
      <footer className="beverage-footer">
        <h3>KPRIT Cafeteria</h3>
        <p>Good Food | Great Taste | Happy Campus</p>
        <p>© 2026 KPRIT Cafeteria</p>
      </footer>

    </div>
  );
}

export default Beverages;
