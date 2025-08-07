import { createSlice } from "@reduxjs/toolkit";
import { Item, ToastData } from "../types";
import { AppState } from "./store";

// Type for our state
export interface AppSliceState {
  toast: ToastData;
  inCartItems: Item[]
}

// Initial state
const initialState: AppSliceState = {
  toast: {
    show: false
  },
  inCartItems: []
};

// Actual Slice
export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    // Action to set the authentication status
    setToast(state, action) {
      state.toast = action.payload;
    },
    emptyCart(state) {
      state.inCartItems = []
    },
    addItemToCart(state, action) {
      if(!state.inCartItems.find(item => item.id === action.payload.id))
        state.inCartItems.push(action.payload)
    },
    removeItemFromCart(state, action) {
      console.log('remove')
      state.inCartItems = state.inCartItems.filter(item => item.id !== action.payload.id)
    }
  },
});

export const { 
  setToast, 
  addItemToCart,
  removeItemFromCart,
  emptyCart
} = appSlice.actions;

export const selectToastState = (state: AppState) => state.app.toast;
export const selectInCartItems = (state: AppState) => state.app.inCartItems;

export default appSlice.reducer;