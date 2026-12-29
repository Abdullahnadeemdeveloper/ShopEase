
import { createSlice } from "@reduxjs/toolkit";

const getCartFromStorage = () => {
  try {
    const savedCart = localStorage.getItem("shopease_cart");

    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error("Error loading cart:", error);
    return [];
  }
};
const initialState = {
  cartItems: getCartFromStorage(),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart: (state, action) => {
      const { product, quantity } = action.payload;

      if (!product || product.stock <= 0) return;

      const existingProduct = state.cartItems.find(
        (item) => item.id === product.id
      );

      const requestedQuantity = Math.max(
        1,
        Math.floor(quantity || 1)
      );

      if (existingProduct) {
        existingProduct.quantity = Math.min(
          existingProduct.quantity + requestedQuantity,
          existingProduct.stock
        );
      } else {
        state.cartItems.push({
          ...product,
          quantity: Math.min(requestedQuantity, product.stock),
        });
      }
    },

    increaseQuantity: (state, action) => {
      const product = state.cartItems.find(
        (item) => item.id === action.payload
      );

      if (product && product.quantity < product.stock) {
        product.quantity += 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const product = state.cartItems.find(
        (item) => item.id === action.payload
      );

      if (product && product.quantity > 1) {
        product.quantity -= 1;
      }
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload
      );
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} = cartSlice.actions;

export default cartSlice.reducer;
