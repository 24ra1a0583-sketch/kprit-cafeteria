import React from 'react'; // Used to import the React library.
import { useDispatch, useSelector } from 'react-redux'; // Used to send actions and access data from the Redux store.
import { addToCart } from './CartSlice'; // Used to import the addToCart action from CartSlice.
import './NonVeg.css'; // Used to import CSS styles for the NonVeg component.
import 'react-toastify/dist/ReactToastify.css'; // Used to import default toast notification styles.
import { toast, ToastContainer } from 'react-toastify'; // Used to import toast notifications and their container.

function NonVeg() { // Used to create a NonVeg functional component.

  const dispatch = useDispatch(); // Used to send actions to the Redux store.
  const cart = useSelector(state => state.cart); // Used to access cart data from the Redux store.

  const items = [ // Used to store all non-vegetarian food items in an array.
    {
      id: 101, // Used to assign a unique ID to the food item.
      name: "Chicken Biryani", // Used to store the food name.
      price: 150, // Used to store the food price.
      rating: "4.5", // Used to store the food rating.
      time: "20-25 min", // Used to store the estimated preparation or delivery time.
      image: "https://images.openai.com/static-rsc-4/5cOfZ8zGj-R5Qt_miVa6IusLT1087JJVDKJF5i7Y4NjGFZWxOaaSs19Tnd45jfEu2qR-nbPeNt0U7dX6iV3h-3tbyrt3xoLXQdQmWZK5ELNfH7eZDezU9rnSqH3c-dSHS1Bf92NMKiTsSXOLI_AIm8aSp4bHW-i9kkTYL6gFWPYgaAjU9pgTYI0JRo8h9e5_?purpose=fullsize", // Used to store the food image URL.
      desc: "Delicious chicken biryani with authentic spices." // Used to store the food description.
    },
    {
      id: 102, // Used to assign a unique ID to the food item.
      name: "Chicken 65", // Used to store the food name.
      price: 130, // Used to store the food price.
      rating: "4.4", // Used to store the food rating.
      time: "15-20 min", // Used to store the estimated time.
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600", // Used to store the food image URL.
      desc: "Crispy and spicy fried chicken pieces." // Used to store the food description.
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

  return ( // Used to return JSX content to display on the webpage.
    <div className="nonveg-page"> {/* Used to create the main non-vegetarian page container. */}
      <ToastContainer position="top-right" autoClose={2000} /> {/* Used to display notifications at the top-right and close them after 2 seconds. */}

      {/* Food Cards */}
      <div className="nonveg-container"> {/* Used to arrange all non-vegetarian food cards. */}

        {items.map(item => ( // Used to loop through the items array and display each food item.
          <div className="nonveg-card" key={item.id}> {/* Used to create an individual food card with a unique key. */}

            <div className="nonveg-image"> {/* Used to create a container for the food image. */}
              <img src={item.image} alt={item.name} /> {/* Used to display the food image and provide alternative text. */}
            </div>

            <div className="nonveg-info"> {/* Used to display the food information. */}

              <div className="nonveg-title-row"> {/* Used to display the food name and rating in one row. */}
                <h3>{item.name}</h3> {/* Used to display the food name as a heading. */}

                <span className="nonveg-rating"> {/* Used to create a section for displaying the food rating. */}
                  ⭐ {item.rating} {/* Used to display the star symbol and food rating. */}
                </span>
              </div>

              <p className="nonveg-desc">{item.desc}</p> {/* Used to display the food description. */}

              <div className="nonveg-food-details"> {/* Used to display the food price and estimated time. */}
                <span>₹{item.price}</span> {/* Used to display the food price in Indian rupees. */}
                <span>🕒 {item.time}</span> {/* Used to display the estimated preparation or delivery time. */}
              </div>

              {/* Add To Cart Button */}
              <div className="nonveg-action"> {/* Used to create a section for the Add To Cart button. */}
                <button
                  className="nonveg-add-btn" // Used to apply CSS styles to the Add To Cart button.
                  onClick={() => {dispatch(addToCart(item));toast.success(`Product ${item.name} added to cart successfully!`)}} // Used to add the selected food item to the cart and display a success notification.
                >
                  ADD TO CART
                </button>
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* Footer */}
      <footer className="nonveg-footer"> {/* Used to create the footer section at the bottom of the page. */}
        <h3>KPRIT Cafeteria</h3> {/* Used to display the cafeteria name. */}
        <p>Good Food | Great Taste | Happy Campus</p> {/* Used to display the cafeteria slogan. */}
        <p>© 2026 KPRIT Cafeteria</p> {/* Used to display the copyright information. */}
      </footer>

    </div>
  );
}

export default NonVeg; // Used to export the NonVeg component so it can be imported into other files.