// Used to import configureStore to create the Redux store.
import { configureStore } from "@reduxjs/toolkit";

// Used to import the cart reducer from CartSlice.
import cartReducers from "./CartSlice";

// Used to create and configure the Redux store.
const store = configureStore({

    // Used to register reducers to manage application state.
    reducer: {

        // Used to manage cart data in the Redux store.
        cart: cartReducers
    }
});

// Used to export the Redux store for use in other components.
export default store;