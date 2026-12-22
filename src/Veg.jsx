import React from 'react'; // Used to import the React library.
import { useDispatch, useSelector } from 'react-redux'; // Used to send actions and access data from Redux store.
import { addToCart } from './CartSlice'; // Used to import the addToCart action.
import './Veg.css'; // Used to import CSS styles for the Veg component.
import 'react-toastify/dist/ReactToastify.css'; // Used to import Toast notification styles.
import { toast, ToastContainer } from 'react-toastify/unstyled'; // Used to display toast notifications.

function Veg() { // Used to create a Veg functional component.

  const dispatch = useDispatch(); // Used to send actions to the Redux store.
  const cart = useSelector(state => state.cart); // Used to access cart data from the Redux store.

  const items = [ // Used to store all vegetarian food items in an array.
    {
      id: 1, // Used to assign a unique ID to the food item.
      name: "Veg Biryani", // Used to store the food name.
      price: 120, // Used to store the food price.
      rating: "4.5", // Used to store the food rating.
      time: "20-25 min", // Used to store the estimated time.
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600", // Used to store the food image URL.
      desc: "Delicious vegetable biryani with authentic spices." // Used to store the food description.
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

  return ( // Used to return JSX content to display on the webpage.
    <div className="zomato-page"> {/* Used to create the main page container. */}
      <ToastContainer position="top-right" autoClose={2000} /> {/* Used to display notifications at the top-right and close after 2 seconds. */}

      {/* Food Cards */}
      <div className="zomato-container"> {/* Used to arrange all food cards. */}

        {items.map(item => ( // Used to loop through the food items and display each item.
          <div className="zomato-card" key={item.id}> {/* Used to create an individual food card with a unique key. */}

            <div className="food-image"> {/* Used to create a container for the food image. */}
              <img src={item.image} alt={item.name} /> {/* Used to display the food image and its alternative name. */}
            </div>

            <div className="food-info"> {/* Used to display food information. */}

              <div className="food-title"> {/* Used to display the food name and rating. */}
                <h3>{item.name}</h3> {/* Used to display the food name. */}

                <span className="rating"> {/* Used to create a section for the rating. */}
                  ⭐ {item.rating} {/* Used to display the food rating. */}
                </span>
              </div>

              <p className="food-desc"> {/* Used to display the food description. */}
                {item.desc}
              </p>

              <div className="food-details"> {/* Used to display the price and preparation time. */}
                <span>₹{item.price}</span> {/* Used to display the food price. */}
                <span>🕒 {item.time}</span> {/* Used to display the estimated time. */}
              </div>

              {/* Add To Cart Button */}
              <div className="food-action"> {/* Used to create a section for the Add To Cart button. */}
                <button
                  className="add-btn" // Used to apply CSS styles to the button.
                  onClick={() => {dispatch(addToCart(item));toast.success(`Product ${item.name} added to cart successfully!`)}} // Used to add the selected item to the cart and display a success message.
                >
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>
        ))}

      </div>
      {/* Footer */}
      <footer className="zomato-footer"> {/* Used to create the footer section. */}
        <h3>KPRIT Cafeteria</h3> {/* Used to display the cafeteria name. */}
        <p>Good Food | Great Taste | Happy Campus</p> {/* Used to display the cafeteria slogan. */}
        <p>© 2026 KPRIT Cafeteria</p> {/* Used to display copyright information. */}
      </footer>

    </div>
  );
}

export default Veg; // Used to export the Veg component for use in other files.