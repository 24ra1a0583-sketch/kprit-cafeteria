// Used to import routing components and navigation functionality from React Router.
import { BrowserRouter, Link, Route, Routes, useNavigate } from "react-router-dom";

// Used to import the Home component.
import Home from "./Home";

// Used to import the Veg component.
import Veg from "./Veg";

// Used to import the Non-Veg component.
import NonVeg from "./NonVeg";

// Used to import the Aboutus component.
import AboutUs from "./Aboutus";

// Used to import the Cart component.
import Cart from "./Cart";

// Used to import CSS styles for the App component.
import "./App.css";

// Used to access data from the Redux store.
import { useSelector } from "react-redux";

// Used to import the Beverages component.
import Beverages from "./Beverages";

// Used to import the Signin component.
import Signin from "./Signin";

// Used to import the Login component.
import Login from "./Login";

// Used to create the App functional component.
function App() {

  // Used to access the cart data stored in the Redux global state.
  let cartItems = useSelector(globalState => globalState.cart);

  // Used to retrieve the logged-in user details from localStorage.
  let user = JSON.parse(localStorage.getItem("loggedInUser"));

  // Used to define the logout functionality.
  let logoutLogics = () => {

    // Used to remove the logged-in user details from localStorage.
    localStorage.removeItem("loggedInUser");

    // Used to reload the page after logout.
    window.location.reload();
  }

  // Used to return the application UI.
  return (
    // Used to enable routing throughout the application.
    <BrowserRouter>

      {/* Used to create the main application container. */}
      <div className="app">

        {/* Used to create the header section. */}
        <header className="header">

          {/* Used to display the cafeteria name and logo. */}
          <h2 className="logo">🍽️ KPRIT Cafeteria</h2>

          {/* Used to create navigation links for different pages. */}
          <nav className="navbar">

            {/* Used to navigate to the Home page. */}
            <Link to="/home">Home</Link>

            {/* Used to navigate to the Veg page. */}
            <Link to="/veg">Veg</Link>

            {/* Used to navigate to the Non-Veg page. */}
            <Link to="/nonveg">NonVeg</Link>

            {/* Used to navigate to the Beverages page. */}
            <Link to="/beverages">Beverages</Link>

            {/* Used to navigate to the Cart page and display the number of cart items. */}
            <Link to="/cart">View Cart {cartItems.length}</Link>

            {/* Used to navigate to the About Us page. */}
            <Link to="/aboutus">About Us</Link>

            {/* Used to check whether a user is logged in. */}
            {user ? (
              <>

                {/* Used to display the logged-in user's email username. */}
                <span>Welcome {user.email.substring(0, user.email.indexOf("@"))}</span>

                {/* Used to log out the current user. */}
                <button onClick={logoutLogics}>Logout</button>
              </>
            ) : (

              // Used to display the Login link when no user is logged in.
              <Link to="/login" className="nav-link">

                {/* Used to display the Login text. */}
                <span>Login</span>
              </Link>
            )}
          </nav>
        </header>

        {/* Used to display the selected page based on its route. */}
        <main className="main-content">

          {/* Used to define routes for all application pages. */}
          <Routes>

            {/* Used to display the Home component for the root URL. */}
            <Route path="/" element={<Home />} />

            {/* Used to display the Home component. */}
            <Route path="/home" element={<Home />} />

            {/* Used to display the Veg component. */}
            <Route path="/veg" element={<Veg />} />

            {/* Used to display the Non-Veg component. */}
            <Route path="/nonveg" element={<NonVeg />} />

            {/* Used to display the Beverages component. */}
            <Route path="/beverages" element={<Beverages/>} />

            {/* Used to display the Cart component. */}
            <Route path="/cart" element={<Cart/>} />

            {/* Used to display the About Us component. */}
            <Route path="/aboutus" element={<AboutUs />} />

            {/* Used to display the Signin component. */}
            <Route path="/signin" element={<Signin />} />

            {/* Used to display the Login component. */}
            <Route path="/login" element={<Login />} />

          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

// Used to export the App component for use in other files.
export default App;