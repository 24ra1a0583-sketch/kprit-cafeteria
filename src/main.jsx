// Used to import StrictMode for highlighting potential problems in the application.
import { StrictMode } from "react";

// Used to import createRoot for rendering the React application.
import { createRoot } from "react-dom/client";

// Used to import the global CSS styles.
import "./index.css";

// Used to import the main App component.
import App from "./App.jsx";

// Used to import Provider to connect Redux with the React application.
import { Provider } from "react-redux";

// Used to import the Redux store.
import store from "./store.js";

// Used to find the root HTML element and render the React application.
createRoot(document.getElementById("root")).render(

  // Used to enable additional checks during development.
  <StrictMode>

    {/* Used to provide the Redux store to all components. */}
    <Provider store={store}>

      {/* Used to display the main App component. */}
      <App />

    </Provider>
  </StrictMode>
);