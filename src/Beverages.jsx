import React from 'react'; // Used to import the React library.
import { useDispatch } from 'react-redux'; // Used to send actions to the Redux store.
import { addToCart } from './CartSlice'; // Used to import the addToCart action from CartSlice.
import './Beverages.css'; // Used to import CSS styles for the Beverages component.

import { toast, ToastContainer } from 'react-toastify'; // Used to import toast notifications and their container.
import 'react-toastify/dist/ReactToastify.css'; // Used to import default toast notification styles.

function Beverages() { // Used to create a Beverages functional component.

  const dispatch = useDispatch(); // Used to send actions to the Redux store.

  const items = [ // Used to store all beverage items in an array.

    // Coffee
    {
      id: 201, // Used to assign a unique ID to the beverage.
      name: "Hot Coffee", // Used to store the beverage name.
      category: "COFFEE", // Used to store the beverage category.
      price: 30, // Used to store the beverage price.
      rating: "4.5", // Used to store the beverage rating.
      time: "5 min", // Used to store the preparation time.
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600", // Used to store the beverage image URL.
      desc: "Freshly brewed hot coffee with rich aroma." // Used to store the beverage description.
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
      image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQA6AMBIgACEQEDEQH/xAAbAAABBQEBAAAAAAAAAAAAAAADAAECBAYFB//EADwQAAIBAgUCBQIEBAQFBQAAAAECAwARBAUSITETQQYiUWFxMoFSkbHBFCNCoQcV0eEzQ1Pw8SVicoLS/8QAGgEAAwEBAQEAAAAAAAAAAAAAAAECAwQFBv/EACcRAQACAgICAgEDBQAAAAAAAAABAgMRITEEEgVBURNhwRQyQoGR/9oADAMBAAIRAxEAPwD2+lxSpiN6Ae9Mx8pNOKR4NAPSphwKYgng0Ar71KmVfWnoBU1PTUAjQMRiFhsPqdvpReWozusaM7myqLk1yss/nxnHuCXxG6n/AKcf9IH60ASSISFTjCHf+mEbqPkd6KwYjYgD3pr+c9/kb1Ini1GwrS9SMawRb2G9UmxaAMZeooHcWq/ivo7k+grhZhmWHg1JCNTcM9vKhI/X2rPLnpiruw1t0nKkjQhsLklzzUVkw2nUxUkAC7MAD71lMQ007hmZgOLFt6WHwpkClma67c15FvmbTOqV/wCq/TaeSfBI27IB30tREwceIXqQS2UjbV39azH+XM1z1G2PrRMMuPwqiSCclQb6Cbg/aqx/L39tXpx+wmkO1Ll8qHVpv6aTzVaRBoIkQ6trq/f/AEouDz4PpXGp0nO2rlf9qvzxQ4hAV8rdj2P+tevh8imaN1ZzGmfk14adC3mhY6dZNypPAP7GlNdVAHAO9+atTw6nkw+IW6uLEW5Brj4aSWNpcLMvUfDvpJvvbsa6IlEr3KnqAH0oYLqff4pAlXPmBUjt2NAkkHVCEeU8i370zQdiWaJWCqR39arMT1CDcFRxVrUOqVXht/iq+JUrIo3bV3AqFBa2Oxv801RxEgVCiPpcXpUlPW6bvTCnqAelQzItr3qSm9ASpU9KgFTU9KgFTWp6V6A4XjSYweHMUylxq0oSpsRqIH6mrWHaP+DgtuuhdNvS1Tz3ADM8pxWDJAMqeQnswN1P5gVlMozKWbJXw8hMeKwimOWO++2w3/Lei06qn7aXXHqIVt+4PapltIPrWGy3PsFDmEOH6zDFSW1rIbAOd7BRx8+9bJG6kYYcfpWOPL78KUc7xbYTLMTOjWdU8vsSbCsh5pI0DAkBfLYfnWj8ZXXwzjXG1gD/AHB/astGUaCKWInS8Y3BO5rxfmJncc/S6L8UwCaCKsQysODqrno5vtc+gqYlMZt37AbV4kbmdtXXMh0MQxuwH70wa62JsO9cuDGqVKh21k7rbarMcvGo2NddYms72UurHBHiE0yRgqBbf0oeElbLcfFg5Tqw091hLb9N/wAPwaeCZ9OxNvmhZlAMRhHsWEijUrfhI4Ir0cOWK6tHcM5h2XgE46btodN1NZ7N1EPiWZAL2waF7DvcW/Q12ocdHLlEOPxZ6YaINJb14tWekaV5psZN5ZsU2rSeyWso/wC/WvoaTExEx0xt+EkchCWReeTQGt1iVUhe+3FJjaQol41tvfeotc7NcEC596vZ6RE3QJkdQFG5v6VVxsjTKpicqgN/LtU5mYqwIJX1qrI97KRpJ4vRoSgZGY2HmIFKpxMA/Y0qNF7aeudQWB7GiA3WquGuoZW5Atf1qweBas1GKbDi3e9SUELbvelfanuLUGkDSvUb3FPcetIJXpUNpACNjvUqAdmA5NIUx35ApWAoBHfavPc+wpTHSzwMsc63+r6ZR+FvWvQCbVlvEWFEk0p03FuKzyz6xsPLPFC6JVxkcU6zJYuJH1W43B9BavRfB+drm+XRShx1BZZFvwf964OMD6SC9kBAMIS4cnjbsb0PLMNiMsmebD4ZcM8v/EgkIK3+exrj9Y9vapa03ed4JMzyfFYJXHUljIG3fkV5F4dzV8LO2W5h/LKPp1Nyjdx+deiQ5xMtlx2CmU7WMfmB/Ss/418P4LNP/Ucq1RYy15Y2Rh1dueLXqfLwfrV3MHvUjgkLcDc8e9JV0AtI9zby1jsuzLPstAikwWJmi/C0LG3xWvy5sRj4tRy7FwsfxwkCvCv4eanOtw1i8fYiIpW4UAcAj43NERx9JF6l0mwqETgKga9mIFqp4jH4dpNSgux3GhSQB6Uq4c0xxX+Fe0L6S6foJvxa9Tnx0yRNErlncWVALt9hXHkzdI95LIBytxc/r+lPhMY+PNsJD0oWIBKg6pL/AIiTc16HjeNud3t/plbLHUO5k0EuJXDR457xYfaPDixAO+7epqWci+ZPZTpVQux3FdrJcrOGjEswsObetcPHSGXEyuHBDOTtza9fQ4+I19MY7Vi51KAlr7NfkChTJ5gblzxcdqNPJHDCGU7qbuW9K5uJmMwXovZfq8vcVaxcQyqNGsBjfY1WCCNCzOT6X3q2k...etc",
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

  const handleAddToCart = (item) => { // Used to create a function that receives the selected beverage item.
    dispatch(addToCart(item)); // Used to send the addToCart action to Redux and add the selected beverage to the cart.
    toast.success(`${item.name} added to cart successfully!`); // Used to display a success notification after adding the beverage.
  };

  return ( // Used to return JSX content to display on the webpage.
    <div className="beverage-page"> {/* Used to create the main beverages page container. */}

      <ToastContainer
        position="top-right" // Used to display toast notifications at the top-right corner.
        autoClose={2000} // Used to automatically close notifications after 2 seconds.
      />

      {/* Beverage Cards */}
      <div className="beverage-container"> {/* Used to arrange all beverage cards. */}

        {items.map(item => ( // Used to loop through the items array and display each beverage.
          <div className="beverage-card" key={item.id}> {/* Used to create an individual beverage card with a unique key. */}

            <div className="beverage-image"> {/* Used to create a container for the beverage image. */}
              <img src={item.image} alt={item.name} /> {/* Used to display the beverage image and provide alternative text. */}

              <span className="beverage-badge"> {/* Used to create a badge for displaying the beverage category. */}
                {item.category} {/* Used to display the category of the beverage. */}
              </span>
            </div>

            <div className="beverage-info"> {/* Used to display beverage information. */}

              <div className="beverage-title"> {/* Used to create a section for the beverage name and rating. */}
                <h3>{item.name}</h3> {/* Used to display the beverage name. */}

                <span className="beverage-rating"> {/* Used to create a section for displaying the beverage rating. */}
                  ⭐ {item.rating} {/* Used to display the star symbol and beverage rating. */}
                </span>
              </div>

              <p className="beverage-desc"> {/* Used to create a paragraph for the beverage description. */}
                {item.desc} {/* Used to display the beverage description. */}
              </p>

              <div className="beverage-details"> {/* Used to display the beverage price and preparation time. */}
                <span>₹{item.price}</span> {/* Used to display the beverage price in Indian rupees. */}
                <span>🕒 {item.time}</span> {/* Used to display the estimated preparation time. */}
              </div>

              {/* Add To Cart */}
              <div className="beverage-action"> {/* Used to create a section for the Add To Cart button. */}
                <button
                  className="beverage-add-btn" // Used to apply CSS styles to the Add To Cart button.
                  onClick={() => handleAddToCart(item)} // Used to call handleAddToCart when the button is clicked and pass the selected item.
                >
                  ADD TO CART
                </button>
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* Footer */}
      <footer className="beverage-footer"> {/* Used to create the footer section at the bottom of the page. */}
        <h3>KPRIT Cafeteria</h3> {/* Used to display the cafeteria name. */}
        <p>Good Food | Great Taste | Happy Campus</p> {/* Used to display the cafeteria slogan. */}
        <p>© 2026 KPRIT Cafeteria</p> {/* Used to display the copyright information. */}
      </footer>

    </div>
  );
}

export default Beverages; // Used to export the Beverages component so it can be imported into other files.