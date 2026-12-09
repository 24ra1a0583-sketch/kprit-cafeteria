import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./Aboutus";
import Cart from "./Cart";
import "./App.css";
import { useSelector } from "react-redux";
import Beverages from "./Beverages";
function App() {
  let cartItems = useSelector(globalState => globalState.cart);
  return (
    <BrowserRouter>
      <div className="app">
        {/* HEADER */}
        <header className="header">
          <h2 className="logo">🍽️ KPRIT Cafeteria</h2>
          {/* NAVIGATION BUTTONS */}
          <nav className="navbar">
            <Link to="/home">Home</Link>
            <Link to="/veg">Veg</Link>
            <Link to="/nonveg">NonVeg</Link>
            <Link to="/beverages">Beverages</Link>
            <Link to="/cart">View Cart {cartItems.length}</Link>
            <Link to="/aboutus">About Us</Link>
          </nav>
        </header>
        {/* PAGE ROUTES */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/beverages" element={<Beverages/>} />
            <Route path="/cart" element={<Cart/>} />
            <Route path="/aboutus" element={<AboutUs />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
export default App;