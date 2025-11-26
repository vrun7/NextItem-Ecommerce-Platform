import { createSlice } from "@reduxjs/toolkit";

// 🔥 Get userId for per-user wishlist
const user = JSON.parse(localStorage.getItem("user"));
const userId = user?._id || "guest";

// Load wishlist from localStorage
const savedWishlist =
  JSON.parse(localStorage.getItem(`wishlist-${userId}`)) || [];

const initialState = {
  items: savedWishlist, // full product objects
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {
      const product = action.payload;
      const exists = state.items.find((p) => p._id === product._id);

      if (exists) {
        state.items = state.items.filter((p) => p._id !== product._id);
      } else {
        state.items.push(product);
      }

      // 🔥 Save new wishlist per user
      localStorage.setItem(
        `wishlist-${userId}`,
        JSON.stringify(state.items)
      );
    },

    removeFromWishlist: (state, action) => {
      state.items = state.items.filter((p) => p._id !== action.payload);

      localStorage.setItem(
        `wishlist-${userId}`,
        JSON.stringify(state.items)
      );
    },

    clearWishlist: (state) => {
      state.items = [];

      localStorage.setItem(`wishlist-${userId}`, JSON.stringify([]));
    },
  },
});

export const { toggleWishlist, removeFromWishlist, clearWishlist } =
  wishlistSlice.actions;

export default wishlistSlice.reducer;
