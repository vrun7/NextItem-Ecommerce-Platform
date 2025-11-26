import { createSlice, nanoid } from "@reduxjs/toolkit";

const EXPIRY_HOURS = 24;
const EXPIRY_MS = EXPIRY_HOURS * 60 * 60 * 1000;

// Get logged-in user ID
const user = JSON.parse(localStorage.getItem("user"));
const userId = user?._id || "guest";

// Read stored orders for this user
const savedOrders =
  JSON.parse(localStorage.getItem(`orders-${userId}`)) || [];

// Helper: check expiry
const isExpired = (order) => {
  if (!order.createdAt) return false;
  return Date.now() - order.createdAt > EXPIRY_MS;
};

const initialState = {
  items: savedOrders, // 👈 per-user loaded orders
};

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    addOrder: {
      reducer(state, action) {
        // Remove expired
        state.items = state.items.filter((o) => !isExpired(o));

        // Add newest order at top
        state.items.unshift(action.payload);

        // Save to per-user storage
        localStorage.setItem(
          `orders-${userId}`,
          JSON.stringify(state.items)
        );
      },

      prepare({ items, total }) {
        return {
          payload: {
            id: nanoid(),
            items,
            total,
            createdAt: Date.now(),
          },
        };
      },
    },

    clearExpiredOrders(state) {
      state.items = state.items.filter((o) => !isExpired(o));

      localStorage.setItem(
        `orders-${userId}`,
        JSON.stringify(state.items)
      );
    },
  },
});

export const { addOrder, clearExpiredOrders } = orderSlice.actions;
export default orderSlice.reducer;
