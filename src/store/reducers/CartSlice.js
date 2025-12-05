import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const CartSlice = createSlice({
  name: "cart",
  initialState: initialState,
  reducers: {
    //addItemToCart
    addItemToCart: (state, action) => {
      const isItemExist = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (isItemExist) {
        (isItemExist.qty += 1), (isItemExist.sum += action.payload.price);
      } else {
        state.items.push({
          ...action.payload,
          qty: 1,
          sum: action.payload.price,
        });
      }
    },
    //removeItemFromCart
    removeItemFromCart: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      )
      if (existingItem && existingItem.qty != 1) {
        existingItem.qty -= 1,
          existingItem.sum -= action.payload.price
      } else {
        state.items = state.items.filter(
          (item) => item.id !== action.payload.id
        )
      }

    },
    //removeProductFromCart
    removeProductFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload.id,
      )
    },
    //emptyCart
    emptyCart: (state, action) => {
      state.items = []
    }
  },
});

export const { addItemToCart, removeItemFromCart, removeProductFromCart, emptyCart } = CartSlice.actions;

export default CartSlice.reducer;
