import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // Initialize items as an empty array
  },
  reducers: {
    addItem: (state, action) => {
      const foundIdx = state.items.findIndex((element) => element.name === action.payload.name);
      if (foundIdx == -1)
        state.items.push({...action.payload, quantity: 1});
      else
        state.items.at(foundIdx).quantity++;
    },
    removeItem: (state, action) => {
      const foundIdx = state.items.findIndex((element) => element.name === action.payload.name);
      if (foundIdx != -1)
        state.items.splice(foundIdx, 1);
    },
    updateQuantity: (state, action) => {
      const foundIdx = state.items.findIndex((element) => element.name === action.payload.data.name);
      if (foundIdx == -1)
        throw `Unable to update quantity for item not in the cart '${action.payload.name}'`;
      const item = state.items.at(foundIdx);
      switch (action.payload.op) {
        case "plus": 
            item.quantity++;
            break;
        case "minus":
            item.quantity--; 
            if (item.quantity === 0)
              state.items.splice(foundIdx, 1);
      }
    }
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;
