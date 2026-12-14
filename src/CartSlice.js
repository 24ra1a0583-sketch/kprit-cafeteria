import { createSlice } from "@reduxjs/toolkit";

let cartSlice = createSlice({
    name: "cart",
    initialState: [], 
    reducers: {
        addToCart: (state, action) => {
           let existingItem = state.find( item => item.name === action.payload.name)
            if(existingItem)
            {   existingItem.quantity += 1; 
            }
            else{
                let finalObject = {...action.payload,quantity:1};/*spread function is used to add the details in array*/
                state.push(finalObject);
            }
        },
        removeFromCart: (state, action) => {
            let itemindex = state.findIndex((item) => item.name === action.payload.name);
                if (itemindex != -1) {
                    state.splice(itemindex, 1);
                }
        },

    IncCount: (state, action) => {
      let item = state.find(
        (item) => item.name === action.payload.name
      );
      if (item) {
        item.quantity += 1;
      }
    },
    DecCount: (state, action) => {
  const itemIndex = state.findIndex(
    (item) => item.name === action.payload.name
  );

  if (itemIndex !== -1) {
    if (state[itemIndex].quantity > 1) {
      state[itemIndex].quantity -= 1;
    } else {
      state.splice(itemIndex, 1);
    }
  }
},
    ClearCart: (state) => (
      state = []
    )
}
});

export const {addToCart, removeFromCart,IncCount,DecCount,ClearCart} = cartSlice.actions; 
//Export the slice then imported by store 
export default cartSlice.reducer;