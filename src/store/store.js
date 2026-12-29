import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../store/slices/cartSlice";

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});
store.subscribe(() => {
  try {
    const cartItems = store.getState().cart.cartItems;

    localStorage.setItem(
      "shopease_cart",
      JSON.stringify(cartItems)
    );
  } catch (error) {
    console.error("Error saving cart:", error);
  }
});


export default store;