// Used to import createSlice to create Redux state and actions.
import { createSlice } from "@reduxjs/toolkit";

// Used to create a cart slice to manage cart operations.
let cartSlice = createSlice({

    // Used to give a name to the cart slice.
    name: "cart",

    // Used to initialize the cart as an empty array.
    initialState: [],

    // Used to define different operations for managing cart items.
    reducers: {

        // Used to add a new item to the cart.
        addToCart: (state, action) => {

            // Used to check whether the item already exists in the cart.
            let existingItem = state.find(item => item.name === action.payload.name)

            // Used to check whether the item is already available.
            if(existingItem)
            {
                // Used to increase the quantity of the existing item by one.
                existingItem.quantity += 1;
            }
            else{

                // Used to copy item details and set its initial quantity to one.
                let finalObject = {...action.payload,quantity:1};

                /* Used to add the new item to the cart array. */
                state.push(finalObject);
            }
        },

        // Used to remove an item completely from the cart.
        removeFromCart: (state, action) => {

            // Used to find the index of the selected item.
            let itemindex = state.findIndex((item) => item.name === action.payload.name);

            // Used to check whether the item exists in the cart.
            if (itemindex != -1) {

                // Used to remove the item from the cart array.
                state.splice(itemindex, 1);
            }
        },

        // Used to increase the quantity of an item.
        IncCount: (state, action) => {

            // Used to find the selected item in the cart.
            let item = state.find(
                (item) => item.name === action.payload.name
            );

            // Used to check whether the item exists.
            if (item) {

                // Used to increase the item quantity by one.
                item.quantity += 1;
            }
        },

        // Used to decrease the quantity of an item.
        DecCount: (state, action) => {

            // Used to find the index of the selected item.
            const itemIndex = state.findIndex(
                (item) => item.name === action.payload.name
            );

            // Used to check whether the item exists in the cart.
            if (itemIndex !== -1) {

                // Used to check whether the quantity is greater than one.
                if (state[itemIndex].quantity > 1) {

                    // Used to decrease the item quantity by one.
                    state[itemIndex].quantity -= 1;
                } else {

                    // Used to remove the item when its quantity becomes zero.
                    state.splice(itemIndex, 1);
                }
            }
        },

        // Used to clear all items from the cart.
        ClearCart: (state) => (

            // Used to return an empty cart array.
            state = []
        )
    }
});

// Used to export all cart actions for use in other components.
export const {addToCart, removeFromCart,IncCount,DecCount,ClearCart} = cartSlice.actions;

// Used to export the cart reducer for the Redux store.
export default cartSlice.reducer;